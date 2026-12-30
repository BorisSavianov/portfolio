"use client";
import { useEffect, useRef } from "react";
import { still } from "@/lib/motion";
import type { Kind } from "@/scene/mount";

const wakes = ["pointermove", "pointerdown", "scroll", "keydown"] as const;

/**
 * A decorative 3D object. A still image of its resting pose is there from the start; Three.js takes over at the visitor's
 * first movement, because until then nothing would move. With reduced motion the image stays.
 */
export function Sculpture({ kind, className }: { kind: Kind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (still()) return;
    const el = ref.current!, off = new AbortController(); let gone = false, stop = () => {};
    const load = () => { off.abort(); import("@/scene/mount").then((m) => { if (!gone) { stop = m.mount(el, kind); el.parentElement!.dataset.on = ""; } }).catch(() => {}); };
    for (const w of wakes) addEventListener(w, load, { passive: true, signal: off.signal });
    return () => { gone = true; off.abort(); stop(); };
  }, [kind]);
  return (
    <div aria-hidden="true" className={`sculpture relative ${className ?? ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed by scripts/stills.mjs */}
      <img src={`/still/${kind}.webp`} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
