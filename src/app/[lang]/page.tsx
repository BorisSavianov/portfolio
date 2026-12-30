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
      <div className="flex min-h-[62svh] flex-col justify-end split:min-h-[46svh]">
        <h1 className="-ml-[.03em] whitespace-nowrap text-[calc((100cqw-2*var(--spacing-page))/4.8)] leading-[.84] max-split:whitespace-normal max-split:text-[26.5vw] max-split:leading-[.8]">{c.ui.home}</h1>
        <p className="lead mt-6">{c.home.lead}</p>
      </div>
      <nav aria-label={c.ui.projects} className="-mx-page mt-8">
        <ul>
          {c.order.map((slug) => {
            const w = c.work[slug];
            return (
              <li key={slug} data-project={slug} className="row">
                <Link href={url(lang, `/work/${slug}`)}><b lang={w.nameLang}>{w.name}</b><span className="text-right max-split:text-left">{w.line}</span></Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <section className="mt-24">
        <h2 className="mb-6 text-[40px]">{c.ui.alsoMade}</h2>
        <Entries items={c.also} />
      </section>
    </Shell>
  );
}
