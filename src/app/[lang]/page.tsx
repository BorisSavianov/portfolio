import type { Metadata } from "next";
import Link from "next/link";
import { Entries } from "@/components/Entries";
import { Shell } from "@/components/Shell";
import { content, pageMeta, url, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params, { meta } = content(lang), m = pageMeta(lang, "", meta.title, meta.description);
  return { ...m, title: { absolute: meta.title } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Lang, c = content(lang);
  return (
    <Shell lang={lang}>
      <h1 className="mt-[12vh] text-[clamp(76px,14.5vw,330px)] leading-[.84] split:whitespace-nowrap max-split:text-[26.5vw]">{c.ui.home}</h1>
      <p className="lead mt-6">{c.home.lead}</p>
      <nav aria-label={c.ui.projects} className="mt-9">
        <ul>
          {c.order.map((slug, i) => {
            const w = c.work[slug];
            return (
              <li key={slug} className="border-t-2">
                <Link href={url(lang, `/work/${slug}`)} className="flex min-h-14 flex-wrap items-baseline justify-between gap-x-6 py-2 no-underline hover:underline">
                  <span lang={w.nameLang} className={`font-poster font-black leading-[1.06] ${i ? "text-[clamp(46px,5.6vw,104px)]" : "text-[clamp(84px,11.2vw,208px)]"}`}>{w.name}</span>
                  <span>{w.line}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <section className="mt-20">
        <h2 className="mb-6 text-[40px]">{c.ui.alsoMade}</h2>
        <Entries items={c.also} />
      </section>
    </Shell>
  );
}
