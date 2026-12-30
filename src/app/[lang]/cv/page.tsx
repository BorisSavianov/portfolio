import type { Metadata } from "next";
import { Entries } from "@/components/Entries";
import { Shell } from "@/components/Shell";
import { content, pageMeta, url, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/cv">): Promise<Metadata> {
  const { lang } = await params, { cv } = content(lang);
  return pageMeta(lang, "/cv", cv.title, cv.description);
}

export default async function CV({ params }: PageProps<"/[lang]/cv">) {
  const lang = (await params).lang as Lang, { cv } = content(lang), h = cv.headings;
  const parts = [["projects", cv.projects], ["experience", cv.experience], ["awards", cv.awards], ["education", cv.education], ["skills", cv.skills]] as const;
  return (
    <Shell lang={lang} path="/cv">
      <h1 className="title mt-8 pt-[.08em]" style={{ "--em": 1 } as React.CSSProperties}>{cv.title}</h1>
      <p className="lead mt-6">{cv.profile}</p>
      <p className="mt-5"><a href={url(lang, "/cv/boris-savyanov.pdf")} type="application/pdf" className="tap font-semibold">{cv.download}</a></p>
      <div className="mt-14 grid max-w-5xl gap-14">
        {parts.map(([k, items]) => <section key={k} className="grid gap-4 wide:grid-cols-[1fr_3fr]"><h2 className="text-[40px]">{h[k]}</h2><Entries items={items} /></section>)}
        <section className="grid gap-4 wide:grid-cols-[1fr_3fr]"><h2 className="text-[40px]">{h.languages}</h2><p>{cv.languages}</p></section>
      </div>
    </Shell>
  );
}
