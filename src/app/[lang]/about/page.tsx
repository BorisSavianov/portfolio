import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import { content, pageMeta, type Lang } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params, { about } = content(lang);
  return pageMeta(lang, "/about", about.title, about.description);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const lang = (await params).lang as Lang, { about } = content(lang);
  return (
    <Shell lang={lang} path="/about">
      <h1 className="mt-8 text-[clamp(96px,17vw,360px)] leading-[.82]">{about.title}</h1>
      <div className="mt-14 grid gap-14">
        {about.sections.map((s) => (
          <section key={s.title}>
            <h2 className="mb-3 text-[40px]">{s.title}</h2>
            <div className="grid gap-3">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}
      </div>
    </Shell>
  );
}
