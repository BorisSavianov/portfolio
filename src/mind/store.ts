import { useSyncExternalStore } from "react";
import type { Slug } from "@/content/types";
import type { Thought } from "@/content/mind";
import { LEAD } from "./rest";
import { play } from "./sound";

/**
 * Everything the site knows about this visit. It lives in memory only: nothing is stored or sent, and a reload starts over.
 * A seal is written before the thing it predicts and is never edited. A replaced seal stays in the list, marked broken.
 */
export type SealKey = "first" | "longest" | "end" | "why";
export type Why = "hire" | "dev" | "thin";
export type From = "cv" | "job" | "uni" | "github" | "linkedin";
export type Seal = { id: number; key: SealKey; at: number; slug?: Slug; why?: Why; broken?: number };
export type Entry = { id: number; seal: number } | { id: number; say: Thought; n?: number | string; at: number };
type State = {
  entries: Entry[]; seals: Seal[];
  opened?: { slug: Slug; at: number; lead: number; seal?: number; direct: boolean };
  /** Milliseconds spent in each section, in the order they were first reached. Keys look like "mateo/exhibit". */
  stays: Record<string, number>;
  from?: From; by: "mouse" | "touch" | "keys"; home: boolean; test: boolean; sound: boolean; ending: boolean;
  result?: { slug: Slug; stays: Record<string, number>; answer?: boolean };
};
let state: State = { entries: [], seals: [], stays: {}, by: "mouse", home: false, test: false, sound: false, ending: false };
const listeners = new Set<() => void>(), initial = state;
const set = (next: Partial<State>) => { state = { ...state, ...next }; listeners.forEach((f) => f()); };
const subscribe = (f: () => void) => { listeners.add(f); return () => void listeners.delete(f); };
export const useMind = () => useSyncExternalStore(subscribe, () => state, () => initial);
export const mind = () => state;
export const change = set;

let ids = 0;
const said = new Set<string>();
/** Adds a thought about something the visitor did. Each one is said once. */
export function think(say: Thought, n?: number | string) {
  if (said.has(say)) return; said.add(say);
  set({ entries: [...state.entries, { id: ++ids, say, n, at: Date.now() }] });
}
export const standing = (key: SealKey) => state.seals.findLast((s) => s.key === key && !s.broken);
export function wipe(key: SealKey) {
  const s = standing(key); if (!s) return;
  set({ seals: state.seals.map((x) => (x === s ? { ...x, broken: Date.now() } : x)) }); play("break", state.sound);
}
export function seal(key: SealKey, what: Pick<Seal, "slug" | "why"> = {}) {
  if (state.result) return; wipe(key);
  const s: Seal = { id: ++ids, key, at: Date.now(), ...what };
  set({ seals: [...state.seals, s], entries: [...state.entries, { id: ++ids, seal: s.id }] }); play("seal", state.sound);
}

/** The first project counts once. A seal needs to be at least 150 ms older than the click. */
export function open(slug: Slug, direct = false) {
  if (state.opened) return;
  const s = direct ? undefined : standing("first"), at = Date.now(), lead = s ? at - s.at : 0, counts = s && lead >= LEAD;
  set({ opened: { slug, at, lead, seal: counts ? s.id : undefined, direct } });
  think("opened", slug); setTimeout(() => seal("end"), 900);
}

const score = { hire: 0, dev: 0 };
export function evidence(who: keyof typeof score, n: number) { score[who] += n; }
/** Says something specific only when the evidence is clear. Otherwise it says something broad, and admits it later. */
export function writeWhy(sure = false) {
  const { hire, dev } = score, why: Why = Math.max(hire, dev) >= 2 && Math.abs(hire - dev) >= 1 ? (hire > dev ? "hire" : "dev") : "thin";
  const now = standing("why"); if (now ? now.why === why : sure && why === "thin") return;
  seal("why", { why });
}
export function stay(ids: string[], ms: number) {
  if (state.result || !ids.length) return;
  const stays = { ...state.stays }; for (const id of ids) stays[id] = (stays[id] ?? 0) + ms / ids.length;
  state = { ...state, stays }; // no listeners: nothing on screen depends on it until the end
}
export function finish(slug: Slug) { if (state.result) return; if (!standing("why")) writeWhy(); set({ result: { slug, stays: state.stays } }); }
export const answer = (right: boolean) => state.result && set({ result: { ...state.result, answer: right } });

export const trace: [Slug, number][] = [];
/** The test code: results and timings only, nothing about the person. scripts/score.mjs reads it. */
export function testCode() {
  const { opened: o, result: r, seals } = state; if (!o || !r) return "";
  const first = seals.find((s) => s.id === o.seal), own = Object.entries(r.stays).filter(([k]) => k.startsWith(r.slug + "/")).sort((a, b) => b[1] - a[1]), at = own.find(([k]) => k.endsWith("/exhibit"))?.[1] ?? 0, long = seals.some((s) => s.key === "longest" && s.slug === r.slug && !s.broken);
  return ["S1", state.by, o.direct ? "direct" : first?.slug ?? "none", o.slug, o.lead, seals.filter((s) => s.key === "first" && s.broken).length,
    long ? own[0]?.[0].split("/")[1] ?? "none" : "unsealed", Math.round(at / 1000), Math.round((own[0]?.[1] ?? 0) / 1000), seals.findLast((s) => s.key === "why")?.why, r.answer === undefined ? "?" : r.answer ? "yes" : "no",
    trace.slice(-24).map(([s, ms]) => `${s[0]}${ms}`).join(".") || "-"].join(",");
}
