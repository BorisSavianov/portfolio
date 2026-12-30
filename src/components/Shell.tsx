import Link from "next/link";
import type { Slug } from "@/content/types";
import { content, names, other, url, type Lang } from "@/lib/i18n";
import { Ending } from "@/mind/LateEnding";
import { Watch } from "@/mind/Watch";
import { CopyAddress } from "./CopyAddress";

/** The contact address comes from the CONTACT_ADDRESS environment variable. */
const address = process.env.CONTACT_ADDRESS;

/** Header, content and contact. `path` is this page's address without its language; `project` floods the page with that project's colour. */
export function Shell({ lang, path = "", project, children }: { lang: Lang; path?: string; project?: Slug; children: React.ReactNode }) {
  const { ui, order, work } = content(lang), o = other(lang), next = project && order[(order.indexOf(project) + 1) % order.length];
  const foot = (
      <footer id="contact" className="px-page pb-10 pt-24">
        <h2 className="text-[clamp(64px,13cqw,220px)] leading-[.84]">{ui.contactTitle}</h2>
        <p className="lead mt-6">{ui.contact}</p>
        {address && (
          <p className="mt-4 flex flex-wrap items-center gap-x-5 text-[clamp(20px,1.75vw,28px)]">
            <a href={`mailto:${address}`} className="tap">{address}</a>
            <CopyAddress address={address} copy={ui.copy} copied={ui.copied} />
          </p>
        )}
        <p className="mt-14 text-base">{ui.privacy}</p>
      </footer>
  );
  return (
    <>
    <div className="@container flex min-h-svh min-w-0 flex-col split:col-start-1 split:row-start-1">
      <div data-project={project} className={`flex flex-1 flex-col ${project ? "flood pb-24" : ""}`}>
        <header className="flex flex-wrap items-center gap-x-6 px-page pt-3 font-semibold">
          {path && <Link href={url(lang)} className="tap mr-auto">{ui.home}</Link>}
          <nav aria-label={lang === "bg" ? "Основна навигация" : "Main"} className={`flex flex-wrap gap-x-6 ${path ? "" : "ml-auto"}`}>
            <Link href={url(lang, "/about")} className="tap" aria-current={path === "/about" ? "page" : undefined}>{ui.about}</Link>
            <Link href={url(lang, "/cv")} className="tap" aria-current={path === "/cv" ? "page" : undefined}>{ui.cv}</Link>
            <Link href={url(o, path)} hrefLang={o} lang={o} className="tap">{ui.otherLang}</Link>
            <a href="#contact" className="tap">{ui.write}</a>
          </nav>
        </header>
        <main id="content" tabIndex={-1} className="flex-1 px-page outline-none">{children}</main>
      </div>
      {!project && foot}
    </div>
    <Watch lang={lang} page={project ?? (path.slice(1) || "home")} slug={project} />
    {project && <Ending lang={lang} slug={project} address={address} names={names(lang)} ui={{ contact: ui.contact, copy: ui.copy, copied: ui.copied, write: ui.write }} />}
    {project && next && (
      <div className="@container min-w-0 split:col-span-2">
        <nav aria-label={ui.next} className="px-page pt-24"><Link href={url(lang, `/work/${next}`)} data-project={next} className="group inline-block no-underline">{ui.next} <span lang={work[next].nameLang} className="block font-poster text-[clamp(46px,5.6vw,104px)] font-black leading-none group-hover:underline">{work[next].name}</span></Link></nav>
        {foot}
      </div>
    )}
    </>
  );
}
