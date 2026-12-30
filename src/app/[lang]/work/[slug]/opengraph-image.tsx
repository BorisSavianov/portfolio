import type { Slug } from "@/content/types";
import { mindText } from "@/content/mind";
import { card, floods } from "@/lib/card";
import { content, langs, slugs } from "@/lib/i18n";

export { contentType, size } from "@/lib/card";
export const alt = "Boris Savyanov";
export const generateStaticParams = () => langs.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params, w = content(lang).work[slug as Slug], [back, ink, em] = floods[slug as Slug], t = mindText[lang as "en" | "bg"];
  return card({ name: [w.name], em, line: w.lead, back, ink, seal: t.seals.longest, sealed: t.closed });
}
