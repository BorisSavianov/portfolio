import type { Metadata } from "next";
import { content, langs, SITE, type Lang } from "@/lib/i18n";
import { body, poster } from "@/lib/fonts";
import "../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { meta } = content((await params).lang);
  return { metadataBase: new URL(SITE), title: { default: meta.title, template: "%s · Boris Savyanov" }, description: meta.description };
}

export default async function Layout({ params, children }: LayoutProps<"/[lang]">) {
  const lang = (await params).lang as Lang, { ui } = content(lang);
  return (
    <html lang={lang} className={`${body.variable} ${poster.variable}`}>
      <body>
        <a href="#content" className="fixed left-2 top-2 z-50 -translate-y-24 bg-seal px-4 py-3 font-semibold text-white focus:translate-y-0">{ui.skip}</a>
        <div className="split:grid split:grid-cols-[minmax(0,3fr)_minmax(290px,1fr)]">
          {children}
          <aside aria-label={ui.mind} className="sticky bottom-0 flex h-24 flex-col justify-end bg-mind p-4 text-think split:top-0 split:h-svh split:p-7">
            <p>{ui.mindIntro}</p>
            <noscript><p className="mt-3">{ui.noScript}</p></noscript>
          </aside>
        </div>
      </body>
    </html>
  );
}
