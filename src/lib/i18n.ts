import { notFound } from "next/navigation";
import { bg } from "@/content/bg";
import { en } from "@/content/en";
import type { Names } from "@/content/types";

export const langs = ["en", "bg"] as const;
export type Lang = (typeof langs)[number];
export const slugs = en.order;

/** The public address. Fixed, because the project answers to several and Vercel would report another one. */
export const SITE = process.env.VERCEL ? "https://boris-savyanov.vercel.app" : "http://localhost:3000";

export function content(lang: string) {
  if (lang === "en") return en;
  if (lang === "bg") return bg;
  notFound();
}
/** Project names, for client code that shouldn't download every page's text. */
export const names = (lang: string) => Object.fromEntries(slugs.map((s) => [s, content(lang).work[s].name])) as Names;
export const other = (lang: Lang): Lang => (lang === "en" ? "bg" : "en");
/** English lives at the root, Bulgarian under /bg. */
export const url = (lang: string, path = "") => (lang === "bg" ? `/bg${path}` : path || "/");

const siteName = "Boris Savyanov";
export function pageMeta(lang: string, path: string, title: string, description: string) {
  return {
    title, description,
    alternates: { canonical: url(lang, path), languages: { en: url("en", path), bg: url("bg", path), "x-default": url("en", path) } },
    openGraph: { title, description, url: url(lang, path), siteName, locale: lang === "bg" ? "bg_BG" : "en_GB", type: "website" as const, images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: siteName }] },
  };
}
