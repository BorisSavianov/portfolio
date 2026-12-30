import { card } from "@/lib/card";
import { content, langs } from "@/lib/i18n";
import { mindText } from "@/content/mind";

export { contentType, size } from "@/lib/card";
export const alt = "Boris Savyanov";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang, { ui, home } = content(lang), t = mindText[lang as "en" | "bg"];
  return card({ name: ui.home.split(" "), em: 3.6, line: home.lead, back: "#fff", ink: "#000", seal: t.seals.why, sealed: t.closed });
}
