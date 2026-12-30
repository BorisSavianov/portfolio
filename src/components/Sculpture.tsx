"use client";
import { useEffect, useRef } from "react";
import { still } from "@/lib/motion";
import type { Kind } from "@/scene/mount";

/** A decorative 3D object. Three.js is fetched only when the object is near the screen and the page is idle. */
export function Sculpture({ kind, className }: { kind: Kind; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!; let gone = false, stop = () => {};
    const load = () => import("@/scene/mount").then((m) => { if (!gone) { stop = m.mount(el, kind, still()); el.dataset.on = ""; } }).catch(() => {});
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); if ("requestIdleCallback" in window) requestIdleCallback(load, { timeout: 1500 }); else setTimeout(load, 300); }, { rootMargin: "300px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); stop(); };
  }, [kind]);
  return <canvas ref={ref} aria-hidden="true" className={`sculpture ${className ?? ""}`} />;
}
