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
      <h1 className="title mt-8 pt-[.08em]" style={{ "--em": 2.2, "--shift": lang === "en" ? 0 : undefined } as React.CSSProperties}>{about.title}</h1>
      <div className="mt-20 grid gap-20">
        {about.sections.map((s) => (
          <section key={s.title} className="grid gap-x-10 gap-y-4 wide:grid-cols-[2fr_3fr]">
            <h2 className="text-[clamp(44px,5.4cqw,72px)] leading-[.94]">{s.title}</h2>
            <div className="grid content-start gap-3 text-[20px]">{s.text.map((t) => <p key={t}>{t}</p>)}</div>
          </section>
        ))}
      </div>
    </Shell>
  );
}
