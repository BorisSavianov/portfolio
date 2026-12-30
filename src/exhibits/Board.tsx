"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { exhibits } from "@/content/exhibits";
import { still, wait } from "@/lib/motion";
import { evidence, think } from "@/mind/store";
import { Act, Frame } from "./Frame";

/** Paul Morphy, Paris Opera, 1858: the position before 16.Qb8+. The pieces are Mateo's own. */
const FEN = "4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4", files = "abcdefgh";
type Piece = "K" | "Q" | "R" | "B" | "N" | "P";
type Position = Record<string, `${"w" | "b"}${Piece}`>;
const start: Position = {};
FEN.split("/").forEach((row, r) => { let f = 0; for (const c of row) { if (+c) f += +c; else start[files[f++] + (8 - r)] = `${c === c.toUpperCase() ? "w" : "b"}${c.toUpperCase() as Piece}`; } });
const squares = [8, 7, 6, 5, 4, 3, 2, 1].flatMap((r) => [...files].map((f) => f + r));

export function Board({ lang }: { lang: Lang }) {
  const t = exhibits[lang].mateo, host = useRef<HTMLDivElement>(null), run = useRef(0);
  const [pos, setPos] = useState(start), [picked, setPicked] = useState<string | null>(null), [tries, setTries] = useState(0), [says, setSays] = useState<string>(), [flash, setFlash] = useState<{ s: string; ok: boolean } | null>(null), [phase, setPhase] = useState<"play" | "moving" | "mate">("play"), [focus, setFocus] = useState("b3");
  useEffect(() => () => { run.current++; }, []);
  const cell = (s: string) => host.current?.querySelector<HTMLElement>(`[data-sq=${s}]`);

  async function finish(message: string) {
    const id = ++run.current; let p = pos; setPhase("moving"); setPicked(null);
    for (const [a, b] of [["b3", "b8"], ["d7", "b8"], ["d1", "d8"]]) {
      const from = cell(a), to = cell(b), piece = from?.firstElementChild;
      if (from && to && piece && !still()) { const x = to.offsetLeft - from.offsetLeft, y = to.offsetTop - from.offsetTop; await piece.animate([{ transform: "none" }, { transform: `translate(${x}px,${y}px)` }], { duration: 190, easing: "cubic-bezier(.5,0,.1,1)" }).finished; }
      if (id !== run.current) return;
      const { [a]: moved, ...rest } = p; p = { ...rest, [b]: moved }; setPos(p); setFlash({ s: b, ok: true }); await wait(520); if (id !== run.current) return;
    }
    setFlash(null); setPhase("mate"); setSays(message);
  }
  function tap(s: string) {
    if (phase !== "play") return; setFocus(s);
    if (pos[s]?.[0] === "w") return setPicked(s);
    if (!picked) return;
    const n = tries + 1; setTries(n);
    if (picked === "b3" && s === "b8") { think(n === 1 ? "firstTry" : "solved"); evidence("dev", 1); return void finish(n === 1 ? t.first : t.solved(n)); }
    think(n === 1 ? "wrongMove" : "stubborn"); setPicked(null); setFlash({ s, ok: false }); setTimeout(() => setFlash((f) => (f?.ok ? f : null)), 300); setSays(n === 1 ? t.wrong : t.wrongAgain);
  }
  const reset = () => { run.current++; setPos(start); setPicked(null); setTries(0); setSays(undefined); setFlash(null); setPhase("play"); };
  function keys(e: React.KeyboardEvent) {
    const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] } as Record<string, number[]>)[e.key]; if (!d) return; e.preventDefault();
    const f = files[files.indexOf(focus[0]) + d[0]], r = +focus[1] + d[1]; if (!f || r < 1 || r > 8) return; setFocus(f + r); cell(f + r)?.focus();
  }
  return (
    <Frame a={t.notes.a} b={t.notes.b} says={says} actions={phase === "mate" ? <Act onClick={reset}>{t.again}</Act> : <Act disabled={phase === "moving"} onClick={() => { think("shown"); void finish(t.shown); }}>{t.show}</Act>}>
      <div ref={host} role="group" aria-label={t.board} onKeyDown={keys} className="relative grid aspect-square touch-manipulation grid-cols-8 border-[3px] border-black split:max-wide:max-w-[35rem] max-split:mx-[calc(var(--spacing-page)*-1)] max-split:border-x-0">
        {squares.map((s) => {
          const p = pos[s], dark = (files.indexOf(s[0]) + +s[1]) % 2, on = s === picked, f = flash?.s === s ? flash : null;
          return (
            <button key={s} type="button" data-sq={s} tabIndex={s === focus ? 0 : -1} onClick={() => tap(s)} aria-pressed={on || undefined}
              aria-label={p ? `${p[0] === "w" ? t.white : t.black} ${t.names[p[1] as Piece]} ${t.on} ${s}` : s}
              className={`relative aspect-square min-w-0 cursor-pointer focus-visible:z-10 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#4a2cf0] ${f ? (f.ok ? "bg-[#ffcf33]" : "bg-black") : on ? "bg-[#ffcf33]" : dark ? "bg-[#a3aeb0]" : "bg-white"}`}>
              {p && <svg viewBox="0 0 100 100" aria-hidden="true" className={`pointer-events-none absolute inset-[4%] z-[5] h-[92%] w-[92%] ${phase === "mate" && s === "e8" ? "fallen" : ""}`}><use href={`/pieces.svg#${p}`} /></svg>}
            </button>
          );
        })}
      </div>
    </Frame>
  );
}
