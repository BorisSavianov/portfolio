"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { exhibits } from "@/content/exhibits";
import { profile } from "@/scene/profile";
import { think } from "@/mind/store";
import { Act, Frame } from "./Frame";

const FORECAST = 26, REAL = 53.9, Y = (v: number) => 560 - v * 8.2;

export function Smog({ lang }: { lang: Lang }) {
  const t = exhibits[lang].dishay, [said, setSaid] = useState<"warned" | "silent" | null>(null), v = said ? REAL : FORECAST;
  const n = (x: number, d = 0) => x.toLocaleString(lang, { minimumFractionDigits: d });
  return (
    <Frame a={t.notes.a} b={t.notes.b} says={said ? t[said] : undefined}
      actions={said ? <Act onClick={() => setSaid(null)}>{t.again}</Act> : <><Act onClick={() => { setSaid("warned"); think("warned"); }}>{t.warn}</Act><Act onClick={() => { setSaid("silent"); think("silent"); }}>{t.dont}</Act></>}>
      <svg viewBox="0 0 1000 620" className="figure block w-full" role="img" aria-label={`${t.chart}. ${said ? `${t.measured}: ${n(REAL, 1)}.` : `${t.forecast}: ${FORECAST}.`} ${t.limit}: 50.`}>
        <rect width="1000" height="620" fill="#2d2456" />
        <g className="smog" style={{ transform: `translateY(${Y(v)}px)` }}><rect width="1000" height="620" fill="#c9a27a" /><rect width="1000" height="6" fill="#ffe2bd" /></g>
        <path d={`M0 620L${profile.map((h, i) => `${(i / (profile.length - 1)) * 1000} ${600 - h * 330}`).join("L")}L1000 620Z`} fill="#15102e" />
        <path d={`M0 ${Y(50)}H1000`} stroke={said ? "#15102e" : "#fff"} strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round" />
        <g fill="#fff" fontSize="34" fontWeight="700"><text x="24" y={Y(50) + 42} fill={said ? "#15102e" : "#fff"}>{t.limit} 50</text>
          <text x="976" y={Y(v) - 18} textAnchor="end" className={said ? "arrive" : ""} key={String(said)}>{said ? `${t.measured} ${n(REAL, 1)}` : `${t.forecast} ${FORECAST}`}</text></g>
        {said && <><path d={`M620 ${Y(FORECAST)}H1000`} stroke="#15102e" strokeWidth="5" strokeDasharray="14 10" /><text x="976" y={Y(FORECAST) - 14} textAnchor="end" fontSize="30" fontWeight="700" fill="#15102e">{t.forecast} {FORECAST}</text></>}
      </svg>
    </Frame>
  );
}
