"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { exhibits } from "@/content/exhibits";
import { still } from "@/lib/motion";
import { think } from "@/mind/store";
import { Act, Frame } from "./Frame";

const LIMIT = 2200, GOAL = 150, W = 460, H = 700, TOP = 140; // TOP is where each line sits
const surface = (full: number, tilt: number, wave: number, t: number) => {
  const y = H - full * (H - TOP), at = (x: number) => y + tilt * (x / W - .5) * 220 + Math.sin(x / 70 + t * 5) * wave;
  let d = `M0 ${H}`; for (let x = 0; x <= W; x += 20) d += `L${x} ${at(x).toFixed(1)}`; return `${d}L${W} ${H}Z`;
};

export function Tanks({ lang }: { lang: Lang }) {
  const t = exhibits[lang].brim, [ate, setAte] = useState({ kcal: 770, protein: 73 }), svg = useRef<SVGSVGElement>(null);
  const sim = useRef({ a: 770 / LIMIT, b: 73 / GOAL, tilt: 0, v: 0, wave: 0, raf: 0, t: 0, x: NaN, to: [770 / LIMIT, 73 / GOAL], push: 0 });
  const wake = useRef<() => void>(() => {});
  useEffect(() => {
    const s = sim.current, [a, b] = svg.current!.querySelectorAll<SVGPathElement>("[data-liquid]");
    const paint = () => { a.setAttribute("d", surface(s.a, s.tilt, s.wave, s.t)); b.setAttribute("d", surface(s.b, s.tilt, s.wave, s.t + 1)); };
    let last = 0;
    const step = (now: number) => {
      const dt = Math.min(.032, (now - (last || now)) / 1000); last = now; s.t += dt;
      s.v += (-90 * s.tilt - 4.5 * s.v + s.push * 40) * dt; s.push *= .8; s.tilt = Math.max(-1.1, Math.min(1.1, s.tilt + s.v * dt)); s.wave = s.wave * .985;
      s.a += (s.to[0] - s.a) * .09; s.b += (s.to[1] - s.b) * .09; paint();
      const busy = Math.abs(s.tilt) + Math.abs(s.v) + s.wave / 20 + Math.abs(s.to[0] - s.a) + Math.abs(s.to[1] - s.b) > .004;
      if (busy) s.raf = requestAnimationFrame(step); else { s.raf = 0; last = 0; }
    };
    wake.current = () => { if (still()) { [s.a, s.b] = s.to; s.wave = s.tilt = 0; paint(); } else if (!s.raf) s.raf = requestAnimationFrame(step); };
    return () => { cancelAnimationFrame(s.raf); s.raf = 0; };
  }, []);
  useEffect(() => { const s = sim.current; s.to = [Math.min(1.2, ate.kcal / LIMIT), Math.min(1.2, ate.protein / GOAL)]; s.wave = 12; wake.current(); }, [ate]);
  const eat = (kcal: number, protein: number) => { think(ate.kcal + kcal > LIMIT ? "over" : "ate"); setAte((a) => ({ kcal: a.kcal + kcal, protein: a.protein + protein })); };
  const tank = (x: number, liquid: string, line: string, value: number, unit: string, full: number) => (
    <g transform={`translate(${x} 0)`} clipPath="url(#tank)">
      <rect width={W} height={H} fill="#fff" /><path data-liquid d={surface(full, 0, 0, 0)} fill={liquid} />
      <path d={`M36 ${TOP}H${W - 36}`} stroke="#181a2c" strokeWidth="5" strokeDasharray="2 14" strokeLinecap="round" />
      <text x="36" y={TOP - 22} fontSize="38" fontWeight="600" fill="#181a2c">{line}</text>
      <g fill="#181a2c"><rect x="24" y={H - 172} width={W - 48} height="148" fill="#fff" /><text x="44" y={H - 88} className="font-poster" fontSize="96" fontWeight="900">{value.toLocaleString(lang)}</text><text x="46" y={H - 44} fontSize="36" fontWeight="600">{unit}</text></g>
    </g>
  );
  return (
    <Frame a={t.notes.a} b={t.notes.b} actions={<><Act onClick={() => eat(150, 25)}>{t.skyr}</Act><Act onClick={() => eat(620, 48)}>{t.chicken}</Act><Act onClick={() => setAte({ kcal: 0, protein: 0 })}>{t.empty}</Act></>} says="">
      <svg ref={svg} viewBox="0 0 960 700" className="figure block w-full cursor-grab touch-pan-y active:cursor-grabbing" role="img" aria-label={`${t.chart}: ${ate.kcal} ${t.kcal}, ${ate.protein} ${t.protein}`} onPointerDown={(e) => { sim.current.x = e.clientX; }} onPointerLeave={() => { sim.current.x = NaN; }} onPointerMove={(e) => { const s = sim.current, dx = e.clientX - s.x; s.x = e.clientX; /* movementX is always 0 for touch on iPhones */ if (!still() && dx) { s.push += Math.max(-3, Math.min(3, dx * .05)); wake.current(); } }}>
        <clipPath id="tank"><rect width={W} height={H} /></clipPath>
        {tank(0, "#ee4366", `${t.limit} ${LIMIT.toLocaleString(lang)}`, ate.kcal, t.kcal, 770 / LIMIT)}{tank(500, "#5b50e0", `${t.goal} ${GOAL}`, ate.protein, t.protein, 73 / GOAL)}
      </svg>
    </Frame>
  );
}
