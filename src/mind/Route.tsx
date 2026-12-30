import type { Lang } from "@/lib/i18n";
import { mindText } from "@/content/mind";
import type { Names, Slug } from "@/content/types";

/** The visitor's own route: sections in the order they reached them, thicker where they stayed longer. */
export function Route({ lang, names, stays, quick }: { lang: Lang; names: Names; stays: Record<string, number>; quick: boolean }) {
  const places = mindText[lang].end.route, all = Object.entries(stays).filter(([, ms]) => ms >= 700), keep = new Set([...all].sort((a, b) => b[1] - a[1]).slice(0, innerWidth < 821 ? 5 : 6).map(([k]) => k)), stops = all.filter(([k]) => keep.has(k));
  if (stops.length < 2) return null;
  const most = Math.max(...stops.map(([, ms]) => ms)), n = stops.length, x = (i: number) => 4 + (92 * i) / (n - 1), y = (i: number) => (i % 2 ? 90 : 10), label = (k: string) => { const [page, part] = k.split("/"); return part ? (part === "start" ? names[page as Slug] : places[k === "elia/exhibit" ? "example" : part]) : places[page]; };
  return (
    <div aria-hidden="true" className="route absolute inset-0" data-quick={quick || undefined}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        {stops.slice(1).map(([k, ms], i) => <path key={k} d={`M${x(i)} ${y(i)}C${(x(i) + x(i + 1)) / 2} ${y(i)} ${(x(i) + x(i + 1)) / 2} ${y(i + 1)} ${x(i + 1)} ${y(i + 1)}`} vectorEffect="non-scaling-stroke" strokeWidth={4 + 34 * (ms / most)} strokeLinecap="round" fill="none" />)}
      </svg>
      {stops.map(([k], i) => <span key={k} className="absolute w-[30cqw] text-base leading-tight text-dim split:w-[15cqw]" style={{ left: `${x(i)}%`, [i % 2 ? "top" : "bottom"]: "94%", transform: `translateX(-${i === 0 ? 0 : i === n - 1 ? 100 : 50}%)`, textAlign: i === 0 ? "left" : i === n - 1 ? "right" : "center", animationDelay: `${(1400 * i) / (n - 1)}ms` }}>{label(k)}</span>)}
    </div>
  );
}
