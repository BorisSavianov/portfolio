import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import type { Slug } from "@/content/types";
import { content, pageMeta, slugs, url, type Lang } from "@/lib/i18n";

export const generateStaticParams = () => slugs.map((slug) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params, w = content(lang).work[slug as Slug];
  return w ? pageMeta(lang, `/work/${slug}`, w.name, w.lead) : {};
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2 className="mb-3 text-[40px]">{title}</h2><div className="grid gap-3">{children}</div></section>;
}
const paras = (list: string[]) => list.map((t) => <p key={t}>{t}</p>);

export default async function WorkPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang: l, slug } = await params, lang = l as Lang, c = content(lang), w = c.work[slug as Slug];
  if (!w) notFound();
  const next = c.order[(c.order.indexOf(slug as Slug) + 1) % c.order.length], n = c.work[next];
  return (
    <Shell lang={lang} path={`/work/${slug}`}>
      <article>
        <h1 lang={w.nameLang} className="mt-8 text-[clamp(96px,17vw,360px)] leading-[.82]">{w.name}</h1>
        <p className="lead mt-6">{w.lead}</p>
        <section className="my-20 border-y-2 py-8">
          <h2 className="mb-3 text-[40px]">{w.exhibit.title}</h2>
          <p>{w.exhibit.text}</p>
        </section>
        <div className="grid max-w-5xl gap-14 wide:grid-cols-2">
          {w.problem && <Part title={c.ui.problem}>{paras(w.problem)}</Part>}
          <Part title={c.ui.part}>{paras(w.part)}</Part>
          {w.decisions && <Part title={c.ui.decisions}>{w.decisions.map((d) => <p key={d.title}><strong>{d.title}</strong> {d.text}</p>)}</Part>}
          <Part title={c.ui.result}>
            {paras(w.result)}
            <ul className="flex flex-wrap gap-x-6">{w.links.map((k) => <li key={k.href}><a href={k.href} className="tap font-semibold">{k.label}</a></li>)}</ul>
          </Part>
        </div>
        {w.tech && (
          <details className="mt-14 max-w-3xl">
            <summary className="cursor-pointer font-poster text-[40px] font-black leading-[1.1]">{c.ui.tech}</summary>
            <ul className="mt-3 grid gap-3">{w.tech.map((t) => <li key={t}>{t}</li>)}</ul>
          </details>
        )}
      </article>
      <p className="mt-24"><Link href={url(lang, `/work/${next}`)} className="group inline-block no-underline">{c.ui.next} <span lang={n.nameLang} className="block font-poster text-[clamp(46px,5.6vw,104px)] font-black leading-none group-hover:underline">{n.name}</span></Link></p>
    </Shell>
  );
}
