import type { Slug } from "@/content/types";
import { exhibits } from "@/content/exhibits";
import type { Lang } from "@/lib/i18n";
import { Board } from "./Board";
import { Smog } from "./Smog";
import { Tanks } from "./Tanks";
import { Throw } from "./Throw";

export function Exhibit({ slug, lang, title, text }: { slug: Slug; lang: Lang; title: string; text: string }) {
  switch (slug) {
    case "omnilab": return <Throw lang={lang} />;
    case "dishay-vt": return <Smog lang={lang} />;
    case "mateo": return <Board lang={lang} />;
    case "brim": return <Tanks lang={lang} />;
    case "elia": return (
      <>
        <h2 className="max-w-[13em] text-[clamp(46px,8cqw,120px)] leading-[.95]">{title}</h2>
        <ul className="my-9 flex flex-wrap gap-x-[.5em] font-poster text-[clamp(32px,4.4cqw,64px)] font-black leading-[1.1]">{exhibits[lang].elia.parts.map((p) => <li key={p} className="border-b-4">{p}</li>)}</ul>
        <p>{text}</p>
      </>
    );
  }
}
