export type SpeechState = { ticket: string | null; status: "idle" | "loading" | "playing" | "error"; unavailable: boolean; reason?: "busy" | "playback" };
type Player = Pick<HTMLAudioElement, "play" | "pause" | "currentTime" | "onended" | "onerror">;
type Dependencies = {
  fetcher: typeof fetch;
  createPlayer: (url: string) => Player;
  createUrl: (blob: Blob) => string;
  revokeUrl: (url: string) => void;
  changed: (state: SpeechState) => void;
};

/** User-triggered playback only. Keep one player, and reuse fetched audio without a second API charge. */
export class NoraSpeechPlayer {
  private generation = 0;
  private player: Player | null = null;
  private controller: AbortController | null = null;
  private cache = new Map<string, string>();
  private attempted = new Set<string>();
  private disposed = false;
  constructor(private dependencies: Dependencies) {}

  stop() {
    this.generation++;
    this.controller?.abort(); this.controller = null;
    if (this.player) { this.player.onended = null; this.player.onerror = null; this.player.pause(); this.player.currentTime = 0; this.player = null; }
    if (!this.disposed) this.dependencies.changed({ ticket: null, status: "idle", unavailable: false });
  }

  async listen(ticket: string, csrfToken: string) {
    if (this.disposed) return;
    this.stop();
    const generation = this.generation;
    const current = () => !this.disposed && generation === this.generation;
    let url = this.cache.get(ticket);
    if (!url && this.attempted.has(ticket)) {
      this.dependencies.changed({ ticket, status: "error", unavailable: true }); return;
    }
    this.dependencies.changed({ ticket, status: "loading", unavailable: false });
    let busy = false;
    try {
      if (!url) {
        this.attempted.add(ticket);
        const controller = new AbortController(); this.controller = controller;
        const fetcher = this.dependencies.fetcher;
        const response = await fetcher("/api/concierge/speech", {
          method: "POST", credentials: "same-origin", cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(35_000)]),
          headers: { "content-type": "application/json", "x-nora-csrf": csrfToken }, body: JSON.stringify({ ticket }),
        });
        if (!response.ok || !response.headers.get("content-type")?.startsWith("audio/")) {
          // This explicit rejection happens before reserving a provider attempt.
          if (response.status === 429 && (await response.json().catch(()=>null))?.error === "speech_busy") {busy=true;this.attempted.delete(ticket);}
          throw new Error("speech_unavailable");
        }
        const blob = await response.blob();
        if (!blob.size || blob.size > 4_000_000) throw new Error("speech_unavailable");
        if (!current()) return;
        url = this.dependencies.createUrl(blob); this.cache.set(ticket, url);
        while (this.cache.size > 8) {
          const oldest = this.cache.keys().next().value!;
          this.dependencies.revokeUrl(this.cache.get(oldest)!); this.cache.delete(oldest);
        }
      }
      if (!current()) return;
      const player = this.dependencies.createPlayer(url); this.player = player;
      player.onended = () => { if (current()) this.stop(); };
      player.onerror = () => { if (current()) { this.stop(); this.dependencies.changed({ ticket, status: "error", unavailable: true }); } };
      await player.play();
      if (current()) this.dependencies.changed({ ticket, status: "playing", unavailable: false });
    } catch {
      if (current()) { this.stop(); this.dependencies.changed({ ticket, status: "error", unavailable: !busy && !this.cache.has(ticket), ...(busy ? {reason:"busy" as const} : this.cache.has(ticket) ? {reason:"playback" as const} : {}) }); }
    }
  }

  dispose() {
    this.disposed = true; this.reset();
  }

  reset() {
    this.stop();
    for (const url of this.cache.values()) this.dependencies.revokeUrl(url);
    this.cache.clear(); this.attempted.clear();
  }
}
