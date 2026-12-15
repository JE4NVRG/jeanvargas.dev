type GsapModule = typeof import("@/lib/gsap");

let cachedGsapPromise: Promise<GsapModule> | null = null;

/**
 * Loads the GSAP + ScrollTrigger bundle on demand, keeping ~63 KB gzip out of
 * the critical initial JavaScript path while preserving full desktop/scroll
 * choreography once the visitor approaches below-the-fold sections.
 */
export function loadGsap(): Promise<GsapModule> {
  if (!cachedGsapPromise) {
    cachedGsapPromise = import("@/lib/gsap");
  }
  return cachedGsapPromise;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Observes a below-the-fold container and invokes `setup` with the lazily
 * loaded GSAP module only when the container comes within `rootMargin` of the
 * viewport. Skips loading GSAP entirely when `prefers-reduced-motion: reduce`
 * is active. Returns a standard React effect cleanup function.
 */
export function runGsapWhenNear(
  element: Element,
  setup: (mod: GsapModule) => (() => void) | void,
  options?: { rootMargin?: string; minWidthPx?: number },
): () => void {
  if (prefersReducedMotion()) return () => {};
  if (
    options?.minWidthPx &&
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    !window.matchMedia(`(min-width: ${options.minWidthPx}px)`).matches
  ) {
    return () => {};
  }

  let cancelled = false;
  let teardown: (() => void) | void;

  const start = () => {
    if (cancelled) return;
    void loadGsap().then((mod) => {
      if (cancelled) return;
      teardown = setup(mod);
    });
  };

  if (typeof IntersectionObserver === "undefined") {
    start();
    return () => {
      cancelled = true;
      if (typeof teardown === "function") teardown();
    };
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        start();
      }
    },
    { rootMargin: options?.rootMargin ?? "250px 0px" },
  );
  observer.observe(element);

  return () => {
    cancelled = true;
    observer.disconnect();
    if (typeof teardown === "function") teardown();
  };
}
