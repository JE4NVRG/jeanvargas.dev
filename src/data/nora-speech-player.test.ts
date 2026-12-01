import assert from "node:assert/strict";
import test from "node:test";
import { NoraSpeechPlayer, type SpeechState } from "../components/concierge/speech-player";
import { visitorRequestPayload } from "../components/concierge/visitor-ui";

function fixture(fetcher: typeof fetch) {
  const states: SpeechState[] = [], revoked: string[] = [], players: {paused: number}[] = [];
  const controller = new NoraSpeechPlayer({ fetcher, changed: value => states.push(value), createUrl: () => `blob:audio-${states.length}`, revokeUrl: url => revoked.push(url), createPlayer: () => {
    const player = {paused:0,currentTime:0,onended:null,onerror:null,play:async()=>{},pause(){this.paused++;}}; players.push(player); return player;
  }});
  return {controller,states,revoked,players};
}
test("speech is explicitly requested with a ticket, replays locally, and stops the previous player", async () => {
  let calls = 0;
  const f = fixture((async (_url, init) => {calls++;assert.deepEqual(JSON.parse(init!.body as string),{ticket:"approved"});assert.equal((init!.headers as Record<string,string>)["x-nora-csrf"],"csrf");return new Response("audio",{headers:{"content-type":"audio/mpeg"}});}) as typeof fetch);
  assert.equal(calls,0);
  await f.controller.listen("approved","csrf"); await f.controller.listen("approved","csrf");
  assert.equal(calls,1); assert.equal(f.players[0].paused,1); assert.equal(f.states.at(-1)!.status,"playing");
  f.controller.dispose(); assert.equal(f.players[1].paused,1); assert.equal(f.revoked.length,1);
});
test("failed requests are not automatically retried or charged again", async () => {
  let calls = 0; const f = fixture((async () => {calls++;return new Response("{}",{status:502});}) as typeof fetch);
  await f.controller.listen("ticket","csrf"); await f.controller.listen("ticket","csrf");
  assert.equal(calls,1);assert.equal(f.states.at(-1)!.unavailable,true);f.controller.dispose();
});
test("a response arriving after stop never starts audio", async () => {
  let resolve!: (response: Response) => void;
  const f = fixture((() => new Promise<Response>(r => {resolve=r;})) as typeof fetch);
  const pending=f.controller.listen("ticket","csrf");f.controller.stop();resolve(new Response("audio",{headers:{"content-type":"audio/mpeg"}}));await pending;
  assert.equal(f.players.length,0);assert.equal(f.states.at(-1)!.status,"idle");f.controller.dispose();
});
test("audio cache has bounded retention and dispose revokes every retained URL", async () => {
  const f=fixture((async()=>new Response("audio",{headers:{"content-type":"audio/mpeg"}})) as typeof fetch);
  for(let n=0;n<10;n++)await f.controller.listen(`ticket-${n}`,"csrf");
  assert.equal(f.revoked.length,2);f.controller.dispose();assert.equal(f.revoked.length,10);
});
test("speech credentials never leak into model history or inflate its payload", () => {
  const payload=visitorRequestPayload("en",[{role:"user",content:"Hi"},{role:"assistant",content:"Hello",speechTicket:"private-playback-ticket"},{role:"user",content:"Can you help?"}] as Parameters<typeof visitorRequestPayload>[1]);
  assert.deepEqual(payload.messages,[{role:"user",content:"Hi"},{role:"assistant",content:"Hello"},{role:"user",content:"Can you help?"}]);
  assert.equal(JSON.stringify(payload).includes("private-playback-ticket"),false);
});
test("an explicit admission rejection permits a user retry without retrying an uncertain generation", async () => {
  let calls=0;
  const f=fixture((async()=>{calls++;return calls===1 ? Response.json({error:"speech_busy"},{status:429}) : new Response("audio",{headers:{"content-type":"audio/mpeg"}});}) as typeof fetch);
  await f.controller.listen("ticket","csrf");assert.equal(calls,1);assert.equal(f.states.at(-1)!.reason,"busy");assert.equal(f.states.at(-1)!.unavailable,false);
  await f.controller.listen("ticket","csrf");assert.equal(calls,2);assert.equal(f.states.at(-1)!.status,"playing");f.controller.dispose();
});
test("native browser fetch is called without an incompatible dependency-object receiver", async () => {
  const f=fixture((async function(this:unknown){assert.equal(this,undefined);return new Response("audio",{headers:{"content-type":"audio/mpeg"}});}) as typeof fetch);
  await f.controller.listen("ticket","csrf");assert.equal(f.states.at(-1)!.status,"playing");f.controller.dispose();
});
