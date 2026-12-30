import type { Metadata } from "next";
import Link from "next/link";
import { bg } from "@/content/bg";
import { en } from "@/content/en";
import { body, poster } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: `404 · ${en.ui.home}`, description: en.ui.notFoundText };

export default function NotFound() {
  return (
    <html lang="en" className={`${body.variable} ${poster.variable}`}>
      <body className="flex min-h-svh flex-col justify-end px-page pb-10">
        <main>
          <h1 className="text-[clamp(76px,14vw,300px)] leading-[.84]">{en.ui.notFound}</h1>
          <p className="lead mt-6">{en.ui.notFoundText} <Link href="/">{en.ui.backHome}</Link></p>
          <p lang="bg" className="mt-4">{bg.ui.notFoundText} <Link href="/bg">{bg.ui.backHome}</Link></p>
        </main>
      </body>
    </html>
  );
}
