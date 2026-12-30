"use client";
import { useEffect } from "react";
import { mindText } from "@/content/mind";
import type { Slug } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { still } from "@/lib/motion";
import { Rest } from "./rest";
import { change, evidence, mind, open, seal, standing, stay, think, trace, wipe, writeWhy, type From } from "./store";

let arrived = false, spoke: Lang | undefined, active = 0, flooding: { el: HTMLElement; until: Promise<unknown> } | undefined;

/** First page of the visit: where they came from, what time it is, what they're holding. */
function arrive(lang: Lang) {
  if (arrived) return; arrived = true;
  const q = new URLSearchParams(location.search), tag = q.get("from"), test = q.has("test"), touch = matchMedia("(hover: none)").matches;
  const host = (() => { try { return new URL(document.referrer).hostname; } catch { return ""; } })(), known = tag && Object.hasOwn(mindText.en.how.from, tag) ? (tag as From) : undefined;
  const from = known ?? (/(^|\.)github\.com$/.test(host) ? "github" : /(^|\.)(linkedin\.com|lnkd\.in)$/.test(host) ? "linkedin" : undefined);
  if (tag || test) { q.delete("from"); q.delete("test"); history.replaceState(history.state, "", location.pathname + (q.size ? `?${q}` : "") + location.hash); }
  change({ from, test, by: touch ? "touch" : "mouse" });
  if (from === "cv" || from === "job") evidence("hire", 3); else if (from === "linkedin") evidence("hire", 2); else if (from === "github") evidence("dev", 2);
  const d = new Date(), h = d.getHours(), week = d.getDay() % 6 > 0, when = `${d.toLocaleDateString(lang === "bg" ? "bg" : "en-GB", { weekday: "long" })}, ${[h, d.getMinutes()].map((n) => String(n).padStart(2, "0")).join(":")}`;
  if (week && h >= 9 && h < 18) evidence("hire", .5);
  setTimeout(() => think(week && h >= 9 && h < 18 ? "work" : h >= 22 || h < 6 ? "late" : "free", when[0].toUpperCase() + when.slice(1)), 900);
  setTimeout(() => { if (!mind().opened && mind().home) think(touch ? "touch" : "mouse"); if (from) writeWhy(true); }, 2600);
  for (const e of ["pointermove", "pointerdown", "keydown", "scroll", "wheel"]) addEventListener(e, () => { active = performance.now(); }, { passive: true, capture: true });
  active = performance.now(); let gone = 0;
  document.addEventListener("visibilitychange", () => { if (document.hidden) gone = Date.now(); else if (gone && Date.now() - gone > 15000) think("back"); });
}

/** Reads the project list. The rule itself is in rest.ts. */
function readList(root: HTMLElement) {
  const rows = [...root.querySelectorAll<HTMLElement>(".row")], slug = (el: Element | null | undefined) => el?.closest<HTMLElement>(".row")?.dataset.project as Slug | undefined, met = new Set<Slug>();
  const hold = (s?: Slug) => rows.forEach((r) => r.toggleAttribute("data-held", r.dataset.project === s));
  const rule = new Rest<Slug>((s) => { if (mind().opened) return; seal("first", { slug: s }); hold(s); met.add(s); if (met.size === 3) setTimeout(() => { if (!mind().opened) think("weighing"); }, 1200); }, () => { hold(); if (!mind().opened) wipe("first"); }, (s, ms) => { if (!mind().opened && ms >= 40) trace.push([s, ms]); });
  let timer = 0, last: { x: number; y: number; t: number } | undefined; const off = new AbortController(), o = { passive: true, signal: off.signal };
  const at = (what: Slug | undefined, speed = 0) => { const t = performance.now(), due = rule.on(t, what ?? null, speed); clearTimeout(timer); if (due !== null) timer = window.setTimeout(() => rule.tick(performance.now()), Math.max(0, due - t)); };
  addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; if (mind().by === "keys") change({ by: "mouse" }); const t = e.timeStamp; at(slug(e.target as Element), last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) / Math.max(t - last.t, 4) : 0); last = { x: e.clientX, y: e.clientY, t }; }, o);
  document.documentElement.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") at(undefined); }, o);
  root.addEventListener("focusin", (e) => { if ((e.target as Element).matches(":focus-visible")) { change({ by: "keys" }); think("keys"); at(slug(e.target as Element)); } }, o);
  root.addEventListener("focusout", (e) => { if (mind().by === "keys" && !slug(e.relatedTarget as Element | null)) at(undefined); }, o);
  // On a phone the poster filling most of the screen plays the part of the pointer, once scrolling has stopped.
  if (matchMedia("(hover: none)").matches) {
    let idle = 0; const settle = () => { const floor = innerHeight - 96; let best: HTMLElement | undefined, most = 90; for (const r of rows) { const b = r.getBoundingClientRect(), seen = Math.min(b.bottom, floor) - Math.max(b.top, 0); if (seen > most) { most = seen; best = r; } } at(best?.dataset.project as Slug | undefined); };
    addEventListener("scroll", () => { clearTimeout(idle); idle = window.setTimeout(settle, 90); }, o); idle = window.setTimeout(settle, 1500); off.signal.addEventListener("abort", () => clearTimeout(idle));
  }
  return () => { off.abort(); clearTimeout(timer); };
}

/** Credits time to whatever crosses the reading line, while the tab is open and the visitor did something in the last 20 seconds. */
function clockStays(page: string, root: HTMLElement) {
  const parts = [...root.querySelectorAll<HTMLElement>("[data-stay]")]; let last = performance.now();
  const id = setInterval(() => {
    const now = performance.now(), ms = Math.min(now - last, 600); last = now; if (document.hidden || now - active > 20000) return;
    const y = innerHeight * .45, here = parts.filter((p) => { const b = p.getBoundingClientRect(); return b.top <= y && b.bottom > y; }).map((p) => `${page}/${p.dataset.stay}`);
    stay(parts.length ? here : [page], ms);
    const s = mind().stays, words = (s[`${page}/problem`] ?? 0) + (s[`${page}/part`] ?? 0) + (s[`${page}/decisions`] ?? 0) + (s[`${page}/result`] ?? 0); if (words > 25000) think("read");
  }, 250);
  return () => clearInterval(id);
}

/** The project's colour spreads from the click and stays until the new page is underneath it. */
function flood(e: MouseEvent) {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='/work/']"); if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const slug = a.pathname.split("/work/")[1] as Slug; if (a.closest(".row")) open(slug);
  if (still() || flooding || !a.closest("[data-project]")) return;
  const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2, el = document.createElement("div");
  el.className = "flooding"; el.dataset.project = slug; el.setAttribute("aria-hidden", "true"); document.body.append(el);
  const mine = { el, until: el.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(150vmax at ${x}px ${y}px)`] }, { duration: 520, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }).finished }; flooding = mine;
  setTimeout(() => { if (flooding === mine) { el.remove(); flooding = undefined; } }, 4000);
}
async function land() {
  const f = flooding; if (!f) return; await f.until; f.el.remove(); if (flooding === f) flooding = undefined;
  document.querySelector("main h1")?.animate([{ transform: "scale(1.6)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 150, easing: "cubic-bezier(.2,0,.1,1)" });
}

/** Watches one page. Renders nothing. */
export function Watch({ lang, page, slug }: { lang: Lang; page: string; slug?: Slug }) {
  useEffect(() => {
    arrive(lang); if (spoke && spoke !== lang) think("lang"); spoke = lang;
    const root = document.getElementById("content")!, stop: (() => void)[] = [clockStays(page, root)];
    document.addEventListener("click", flood, true); stop.push(() => document.removeEventListener("click", flood, true));
    if (page === "home") { change({ home: true }); stop.push(readList(root)); }
    if (page === "about") think("about");
    if (page === "cv") { think("cv"); evidence("hire", 2); }
    if (slug) {
      open(slug, true); void land();
      const see = (q: string, amount: number, f: () => void) => { const el = root.querySelector(q); if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && (e.intersectionRatio >= amount || e.intersectionRect.height > innerHeight * .4)) { io.disconnect(); f(); } }, { threshold: [0, .1, .2, .3, .4, .5] }); io.observe(el); stop.push(() => io.disconnect()); };
      if (slug !== "elia") see("[data-stay=exhibit]", .4, () => { const s = standing("longest"); if (s?.slug !== slug) seal("longest", { slug }); });
      see("[data-stay=result]", .3, () => writeWhy());
      const notes = root.querySelector("details"), toggled = () => { if (notes?.open) { think("tech"); evidence("dev", 1.5); } }; notes?.addEventListener("toggle", toggled); stop.push(() => notes?.removeEventListener("toggle", toggled));
      const code = (e: MouseEvent) => { if ((e.target as Element).closest?.("a[href*='github.com']")) evidence("dev", 2); }; root.addEventListener("click", code); stop.push(() => root.removeEventListener("click", code));
    }
    return () => stop.forEach((f) => f());
  }, [lang, page, slug]);
  return null;
}
