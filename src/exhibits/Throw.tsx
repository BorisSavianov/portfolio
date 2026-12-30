"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { exhibits } from "@/content/exhibits";
import { think } from "@/mind/store";
import { Act, Frame } from "./Frame";

// The same throw as OmniLab's public demo: v0 = (8, 9) m/s, so it lands at 144 / g metres.
const VX = 8, VY = 9, S = 28, X0 = 50, Y0 = 330, X = (m: number) => X0 + m * S;
const land = (g: number) => (2 * VX * VY) / g;
const arc = (g: number) => { const m = land(g), peak = (VY * VY) / (2 * g); return `M${X0} ${Y0}Q${X(m / 2)} ${Y0 - 2 * peak * S} ${X(m)} ${Y0}`; };

export function Throw({ lang }: { lang: Lang }) {
  const t = exhibits[lang].omnilab, f = (n: number, d = 2) => n.toLocaleString(lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  const [guess, setGuess] = useState(18), [ran, setRan] = useState(false), [g, setG] = useState(4.9);
  const off = Math.abs(guess - land(4.9)), says = !ran ? undefined : g === 4.9 ? `${off < .5 ? t.exact : t.result(f(off, 1))} ${t.after}` : t.live(f(g, 1), f(land(g)));
  return (
    <Frame a={t.notes.a} b={t.notes.b} says={says} actions={ran ? <Act onClick={() => { setRan(false); setG(4.9); }}>{t.again}</Act> : <Act onClick={() => { setRan(true); think(off < 4 ? "guessGood" : "guessFar", off); }}>{t.run}</Act>}>
      <svg viewBox="0 0 1000 400" className="figure block w-full overflow-visible" role="img" aria-label={t.chart}>
        <path d="M20 330H980" stroke="currentColor" strokeWidth="4" />
        {[0, 5, 10, 15, 20, 25, 30].map((m) => <g key={m} fill="currentColor"><rect x={X(m) - 2} y="330" width="4" height="14" /><text x={X(m)} y="384" textAnchor="middle" fontSize="32">{m}</text></g>)}
        <path d={arc(9.81)} fill="none" stroke="currentColor" strokeWidth="9" />
        <circle cx={X(land(9.81))} cy="318" r="14" fill="currentColor" />
        {ran && <><path d={arc(g)} pathLength={1} fill="none" stroke="#ffcf33" strokeWidth="9" className="draw" /><circle cx={X(land(g))} cy="318" r="14" fill="#ffcf33" className="arrive" /></>}
        <g transform={`translate(${X(guess)} 0)`} opacity={ran && g !== 4.9 ? .4 : 1}><path d="M0 330V200" stroke="currentColor" strokeWidth="6" /><path d="M0 200L64 222L0 246Z" fill="currentColor" /></g>
      </svg>
      <label className="mt-3 block font-semibold">
        <span className="flex justify-between gap-4"><span>{ran ? t.gravity : t.guess}</span><span className="shrink-0 whitespace-nowrap tabular-nums">{ran ? `${f(g, 1)} m/s²` : `${f(guess, 1)} ${lang === "bg" ? "м" : "m"}`}</span></span>
        {ran ? <input key="g" type="range" min="4.5" max="20" step=".1" value={g} onChange={(e) => setG(+e.target.value)} className="slider" />
          : <input key="m" type="range" min="1" max="32" step=".1" value={guess} onChange={(e) => setGuess(+e.target.value)} className="slider" />}
      </label>
    </Frame>
  );
}
