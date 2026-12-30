"use client";
import { useEffect, useRef, useState } from "react";
import { CopyAddress } from "@/components/CopyAddress";
import type { Lang } from "@/lib/i18n";
import { wait } from "@/lib/motion";
import { mindText } from "@/content/mind";
import type { Content, Names, Slug } from "@/content/types";
import { clock } from "./Panel";
import { Route } from "./Route";
import { answer, change, finish, mind, testCode, useMind, type Seal } from "./store";
import { play } from "./sound";

/** The seals open at the end of whichever case study is finished first, then the site admits how it was done. */
export function Ending({ lang, slug, address, ui, names }: { lang: Lang; slug: Slug; address?: string; ui: Pick<Content["ui"], "contact" | "copy" | "copied" | "write">; names: Names }) {
  const t = mindText[lang].end, how = mindText[lang].how, s = useMind(), box = useRef<HTMLElement>(null), list = useRef<HTMLOListElement>(null), [step, setStep] = useState(() => (mind().result ? 99 : 0));
  const elsewhere = !s.opened || (!!s.result && s.result.slug !== slug), done = !!s.result;
  useEffect(() => {
    if (elsewhere) return; let gone = false;
    const near = new IntersectionObserver(([e]) => change({ ending: e.isIntersecting || e.boundingClientRect.top < 0 }), { rootMargin: "0px 0px -12% 0px" }); near.observe(box.current!);
    const start = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return; start.disconnect(); if (mind().result) return;
      finish(slug); await wait(700); const rows = list.current?.children.length ?? 4;
      for (let i = 1; i <= rows; i++) { if (gone) return; setStep(i); play("open", mind().sound); await wait(800); }
      await wait(600); if (gone) return; setStep(20); await wait(1400); if (gone) return; setStep(99); play("seal", mind().sound);
    }, { rootMargin: "0px 0px -35% 0px" }); start.observe(list.current!);
    return () => { gone = true; near.disconnect(); start.disconnect(); change({ ending: false }); };
  }, [elsewhere, slug]);
  if (elsewhere) return null;

  const o = s.opened!, res = s.result, name = names[o.slug], last = (k: Seal["key"], own?: boolean) => s.seals.findLast((x) => x.key === k && !x.broken && (!own || x.slug === slug));
  const num = (n: number, d = 0) => n.toLocaleString(lang, { maximumFractionDigits: d });
  const span = (ms: number) => { const sec = ms / 1000; if (sec >= 90) { const m = Math.round(sec / 60); return t.mins(num(m), m === 1); } const v = sec < 10 ? Math.round(sec * 10) / 10 : Math.round(sec); return t.secs(num(v, 1), v === 1); };
  const own = Object.entries(res?.stays ?? {}).filter(([k]) => k.startsWith(`${slug}/`)).sort((a, b) => b[1] - a[1]), touched = own.find(([k]) => k === `${slug}/exhibit`)?.[1] ?? 0, longest = !res || own.length ? last("longest", true) : undefined, stayed = own[0]?.[0] === `${slug}/exhibit`;
  const first = s.seals.find((x) => x.id === o.seal), crossed = s.seals.filter((x) => x.key === "first" && x.broken), why = last("why"), end = last("end");
  const rows: { key: Seal["key"]; at?: number; say: string; text: string }[] = [
    o.direct ? { key: "first", say: t.direct, text: t.directText(name) } : first ? { key: "first", at: first.at, say: names[first.slug!], text: first.slug === o.slug ? t.firstHit(span(o.lead)) : t.firstMiss(name) } : { key: "first", say: t.quick, text: t.quickText(name) },
    ...(longest ? [{ key: "longest" as const, at: longest.at, say: t.touchable, text: stayed ? t.stayHit(span(touched)) : t.stayMiss(own[0] ? t.route[own[0][0].split("/")[1]] : "", span(own[0]?.[1] ?? 0), span(touched)) }] : []),
    { key: "end", at: end?.at, say: t.finished, text: t.finishedText },
    { key: "why", at: why?.at, say: t.last, text: t.lastText },
  ];
  const confess = [
    ...(o.direct ? [] : [s.home && o.slug === "omnilab" ? how.size : how.resisted]), ...(first ? [how[s.by]] : []), ...(!o.direct && crossed.length ? [how.rewrote(crossed.length)] : []),
    ...(longest ? [how.touchable] : []), how.end, ...(s.from ? [how.from[s.from]] : []), ...(s.entries.some((e) => "say" in e && e.say === "cv") ? [how.cv] : []), ...(s.entries.some((e) => "say" in e && e.say === "tech") ? [how.tech] : []), ...(why?.why === "thin" ? [how.thin] : []),
  ];
  return (
    <section ref={box} aria-labelledby="ending" className="ending @container relative z-10 min-h-svh bg-mind px-page pb-24 pt-[clamp(60px,9vw,150px)] text-think split:col-span-2">
      <h2 id="ending" className="text-[clamp(64px,10vw,190px)] leading-[.86]">{t.title}</h2>
      <ol ref={list} className="mt-12 grid max-w-[1120px] gap-3.5">
        {rows.map((r, i) => (
          <li key={r.key} data-open={step > i || undefined} className="envelope">
            <div><strong>{mindText[lang].seals[r.key]}</strong>{r.at !== undefined && <span>{mindText[lang].sealed} {clock(r.at, lang)}</span>}
              {r.key === "first" && !o.direct && step > i && crossed.length > 0 && <span className="block">{t.crossed}: {crossed.slice(-6).map((x, k) => <span key={x.id}>{k > 0 && ", "}<s>{names[x.slug!]}</s> {clock(x.at, lang)}</span>)}{crossed.length > 6 && ` ${t.more(crossed.length - 6)}`}</span>}
            </div>
            <div className="inside"><strong>{r.say}</strong>{r.text}</div>
          </li>
        ))}
      </ol>
      <div className="relative mt-[clamp(60px,8vw,120px)]">
        {done && step >= 20 && <Route lang={lang} names={names} stays={res!.stays} quick={step === 99} />}
        <div className={`verdict relative grid min-h-[max(24rem,42cqw)] content-center py-16 ${step === 99 ? "" : "invisible"}`} data-on={step === 99 || undefined}>
          <p className="big font-poster text-[clamp(70px,14cqw,280px)] font-black leading-[.84] tracking-[-.012em]">{why?.why && t.why[why.why]}</p>
        </div>
      </div>
      <div className={`mt-10 ${step === 99 ? "" : "invisible"}`}>
        <p className="text-[20px]">{why && t.whyAt(clock(why.at, lang))}</p>
        <div className="mt-5 flex flex-wrap gap-3">{([[true, t.right], [false, t.wrongAnswer]] as const).map(([v, label]) => <button key={label} type="button" aria-pressed={res?.answer === v} onClick={() => answer(v)} className="tap cursor-pointer border-2 border-current px-5 font-bold hover:bg-think hover:text-mind aria-pressed:bg-think aria-pressed:text-mind">{label}</button>)}</div>
        <div role="status" className="lead mt-7 min-h-[5.5em]">
          {res?.answer !== undefined && <><p>{res.answer ? `${t.yes} ${ui.contact}` : t.no}</p><p className="mt-3 flex flex-wrap items-center gap-x-5">{address ? <><a href={`mailto:${address}`} className="tap">{address}</a><CopyAddress address={address} copy={ui.copy} copied={ui.copied} /></> : <a href="#contact" className="tap">{ui.write}</a>}</p></>}
        </div>
        <details className="mt-8"><summary className="font-poster text-[40px] font-black leading-[1.1]">{t.how}</summary><ul className="mt-4 grid gap-3">{confess.map((c) => <li key={c} className="max-w-[60ch]">{c}</li>)}</ul></details>
        {s.test && <div className="mt-10 border-2 border-current p-5"><p>{res?.answer === undefined ? t.testFirst : t.test}</p>{res?.answer !== undefined && <><code className="my-4 block text-base break-all">{testCode()}</code><CopyAddress address={testCode()} copy={t.copy} copied={t.copied} /></>}</div>}
        <p className="mt-10 text-dim">{t.local}</p>
      </div>
    </section>
  );
}
