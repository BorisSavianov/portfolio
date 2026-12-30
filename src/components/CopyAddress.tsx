"use client";
import { useEffect, useState } from "react";

export function CopyAddress({ address, copy, copied }: { address: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => setDone(false), 2000); return () => clearTimeout(t); }, [done]);
  return (
    <button type="button" onClick={() => navigator.clipboard.writeText(address).then(() => setDone(true), () => {})} className="tap cursor-pointer border-2 border-current px-4 text-lg font-semibold">
      <span aria-live="polite">{done ? copied : copy}</span>
    </button>
  );
}
