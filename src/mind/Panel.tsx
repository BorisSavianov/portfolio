"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { mindText } from "@/content/mind";
import type { Content, Names, Slug } from "@/content/types";
import { change, useMind, type Entry } from "./store";
import { play } from "./sound";

export const clock = (t: number, lang: Lang) => new Date(t).toLocaleTimeString(lang === "bg" ? "bg" : "en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" });

/** What the site is thinking: a column on a desktop, a strip that opens on a phone. */
export function Panel({ lang, ui, names }: { lang: Lang; ui: Pick<Content["ui"], "mind" | "mindIntro" | "noScript">; names: Names }) {
  const t = mindText[lang], s = useMind(), [up, setUp] = useState(false);
  const latest = new Map(s.seals.filter((x) => x.broken).map((x) => [x.key, x.id]));
  const shown = s.entries.filter((e) => { if (!("seal" in e)) return true; const x = s.seals.find((q) => q.id === e.seal)!; return !x.broken || latest.get(x.key) === x.id; }).slice(-5);
  const words = (e: Extract<Entry, { say: unknown }>) => { const n = e.say === "opened" ? names[e.n as Slug] : typeof e.n === "number" ? e.n.toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : e.n ?? ""; return (t.thoughts[e.say] as (n: string) => string)(n); };
  return (
    // The wrapper ends with the reading column, so the panel leaves when the ending takes over the page.
    <div className="contents split:col-start-2 split:row-start-1 split:block">
    <aside aria-label={ui.mind} data-away={s.ending || undefined} className="mind sticky bottom-0 z-30 h-24 text-think split:top-0 split:h-svh">
      <div data-up={up || undefined} className="panel absolute inset-x-0 bottom-0 flex h-full flex-col max-split:data-[up]:h-[66svh] overflow-hidden bg-mind px-4 pb-3 split:p-7">
        <button type="button" aria-expanded={up} onClick={() => setUp(!up)} className="flex min-h-9 shrink-0 cursor-pointer items-center text-left text-base font-bold split:hidden">{up ? t.close : t.open}</button>
        <ol className="flex min-h-0 flex-1 flex-col justify-end gap-3.5 overflow-hidden max-split:data-[up]:pb-2" data-up={up || undefined}>
          {shown.length < 5 && <li className="thought">{ui.mindIntro}</li>}
          {shown.map((e) => {
            if (!("seal" in e)) return <li key={e.id} className="thought">{words(e)}</li>;
            const x = s.seals.find((q) => q.id === e.seal)!;
            return <li key={e.id} className="seal" data-broken={x.broken ? "" : undefined}><strong>{t.seals[x.key]}</strong><span><span className="said">{t.sealed} </span><span className="time">{clock(x.at, lang)}</span></span></li>;
          })}
        </ol>
        <button type="button" aria-pressed={s.sound} onClick={() => { change({ sound: !s.sound }); play("seal", !s.sound); }} className={`tap mt-3 shrink-0 cursor-pointer text-base underline underline-offset-4 ${up ? "" : "max-split:hidden"}`}>{s.sound ? t.soundOff : t.soundOn}</button>
        <p role="status" className="sr-only">{s.seals.length > 0 ? t.announce : ""}</p>
        <noscript><p className="mt-3">{ui.noScript}</p></noscript>
      </div>
    </aside>
    </div>
  );
}
