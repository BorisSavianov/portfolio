import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image, { type StaticImageData } from "next/image";
import { Sculpture } from "@/components/Sculpture";
import { Shell } from "@/components/Shell";
import { exhibits } from "@/content/exhibits";
import type { Slug } from "@/content/types";
import { Exhibit } from "@/exhibits";
import type { Kind } from "@/scene/mount";
import brim1 from "../../../../../public/img/brim-today.webp";
import brim2 from "../../../../../public/img/brim-log.webp";
import brim3 from "../../../../../public/img/brim-trend.webp";
import story from "../../../../../public/img/dishay-story.webp";
import elia from "../../../../../public/img/elia-start.webp";
import mac from "../../../../../public/img/mateo-mac.webp";
import phone from "../../../../../public/img/mateo-review.webp";
import { content, pageMeta, slugs, type Lang } from "@/lib/i18n";

export const generateStaticParams = () => slugs.map((slug) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params, w = content(lang).work[slug as Slug];
  return w ? pageMeta(lang, `/work/${slug}`, w.name, w.lead) : {};
}

const objects: Partial<Record<Slug, { kind: Kind; box: string }>> = {
  omnilab: { kind: "arc", box: "split:h-[30cqw]" },
  "dishay-vt": { kind: "valley", box: "split:h-[34cqw]" },
  mateo: { kind: "queen", box: "split:-mt-[33cqw] split:ml-auto split:h-[48cqw] split:!w-[30cqw] split:-mr-[2cqw]" },
  brim: { kind: "tanks", box: "split:-mt-[31cqw] split:ml-auto split:h-[47cqw] split:!w-[45cqw] split:-mr-[3cqw] split:-mb-[3cqw]" },
};
const pictures: Record<Slug, StaticImageData[]> = { omnilab: [], "dishay-vt": [story], mateo: [mac, phone], brim: [brim1, brim2, brim3], elia: [elia] };

function Part({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section data-stay={id}><h2 className="mb-3 text-[40px]">{title}</h2><div className="grid gap-3">{children}</div></section>;
}
const paras = (list: string[]) => list.map((t) => <p key={t}>{t}</p>);

export default async function WorkPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang: l, slug } = await params, lang = l as Lang, c = content(lang), w = c.work[slug as Slug];
  if (!w) notFound();
  const object = objects[slug as Slug], shots = pictures[slug as Slug], alts = exhibits[lang].images[slug as Slug];
  return (
    <Shell lang={lang} path={`/work/${slug}`} project={slug as Slug}>
      <article>
        <div data-stay="start">
        <h1 lang={w.nameLang} className="title mt-8 pt-[.08em]">{w.name}</h1>
        <div className="mt-8 grid items-start gap-x-8 split:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <p className="lead">{w.lead}</p>
          {object && <Sculpture kind={object.kind} className={`pointer-events-none h-[72vw] w-full ${object.box}`} />}
        </div>
        </div>
        <section data-stay="exhibit" aria-label={w.exhibit.title} className="my-20 split:my-28"><Exhibit slug={slug as Slug} lang={lang} title={w.exhibit.title} text={w.exhibit.text} /></section>
        <div className="grid max-w-5xl gap-14 wide:grid-cols-2">
          {w.problem && <Part id="problem" title={c.ui.problem}>{paras(w.problem)}</Part>}
          <Part id="part" title={c.ui.part}>{paras(w.part)}</Part>
          {w.decisions && <Part id="decisions" title={c.ui.decisions}>{w.decisions.map((d) => <p key={d.title}><strong>{d.title}</strong> {d.text}</p>)}</Part>}
          <Part id="result" title={c.ui.result}>
            {paras(w.result)}
            <ul className="flex flex-wrap gap-x-6">{w.links.map((k) => <li key={k.href}><a href={k.href} className="tap font-semibold">{k.label}</a></li>)}</ul>
          </Part>
        </div>
        {shots.length > 0 && (
          <div data-stay="pictures" tabIndex={slug === "brim" ? 0 : undefined} role={slug === "brim" ? "group" : undefined} aria-label={slug === "brim" ? alts.join(". ") : undefined} className={`mt-20 flex items-start gap-[2.6cqw] ${slug === "brim" ? "max-split:-mx-page max-split:snap-x max-split:scroll-px-page max-split:overflow-x-auto max-split:px-page" : "max-split:flex-wrap"}`}>
            {shots.map((s, k) => <Image key={s.src} src={s} alt={alts[k]} sizes={s.width > s.height ? "(max-width: 820px) 100vw, 56vw" : "(max-width: 820px) 60vw, 20vw"} className={s.width > s.height ? "h-auto w-full min-w-0 split:flex-[3]" : `h-auto min-w-0 ${slug === "brim" ? "shrink-0 snap-start w-[min(62vw,300px)] split:w-[23cqw]" : "w-[60%] split:flex-1"}`} />)}
          </div>
        )}
        {w.tech && (
          <details data-stay="tech" className="mt-14 max-w-3xl">
            <summary className="cursor-pointer font-poster text-[40px] font-black leading-[1.1]">{c.ui.tech}</summary>
            <ul className="mt-3 grid gap-3">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </details>
        )}
      </article>
    </Shell>
  );
}
