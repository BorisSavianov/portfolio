import type { MetadataRoute } from "next";
import { langs, SITE, slugs, url } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/cv", ...slugs.map((s) => `/work/${s}`)], full = (l: string, p: string) => new URL(url(l, p), SITE).href;
  return langs.flatMap((l) => paths.map((p) => ({ url: full(l, p), alternates: { languages: { en: full("en", p), bg: full("bg", p) } } })));
}
