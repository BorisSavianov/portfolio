import { join } from "node:path";
import PDFDocument from "pdfkit";
import { content, langs, SITE, url, type Lang } from "@/lib/i18n";

export const dynamic = "force-static";
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

const font = (name: string) => join(process.cwd(), "assets/fonts", `${name}.ttf`);
const W = 595.28, M = 42, SIDE = 112, X = M + SIDE, WIDE = W - M - X;

/** The CV page as one sheet of A4, from the same text. It is made at build time, so the address comes from CONTACT_ADDRESS. */
export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang, { cv, ui } = content(lang), h = cv.headings, address = process.env.CONTACT_ADDRESS, site = new URL(url(lang), SITE);
  const doc = new PDFDocument({ size: "A4", margin: 0, lang, tagged: true, displayTitle: true, pdfVersion: "1.7", info: { Title: `${ui.home}, ${cv.title}`, Author: ui.home } }), chunks: Buffer[] = [];
  const done = new Promise<Buffer>((ok) => { doc.on("data", (c: Buffer) => chunks.push(c)); doc.on("end", () => ok(Buffer.concat(chunks))); });
  doc.registerFont("body", font("body-400")); doc.registerFont("bold", font("body-700")); doc.registerFont("poster", font("poster-900"));
  let y = 34;
  const put = (tag: string, f: string, size: number, text: string, x: number, width: number, o: PDFKit.Mixins.TextOptions = {}) => {
    doc.font(f).fontSize(size); const box = { width, lineGap: size < 12 ? 1.6 : 0, ...o };
    doc.addStructure(doc.struct(tag, {}, () => { doc.text(text, x, y, box); })); return doc.heightOfString(text, box);
  };
  y += put("H1", "poster", 58, ui.home, M - 1.5, W - 2 * M) - 4;
  const facts: [string, string?][] = [[cv.city], ...(address ? [[address, `mailto:${address}`] as [string, string]] : []), [site.host, `${site.href}?from=cv`], ["github.com/BorisSavianov", "https://github.com/BorisSavianov"]];
  let x = M; for (const [text, link] of facts) { doc.font("bold").fontSize(9.5); const w = doc.widthOfString(text); put(link ? "Link" : "P", "bold", 9.5, text, x, w + 2, { link, underline: !!link, lineBreak: false }); x += w + 18; }
  y += 24; y += put("P", "body", 11.5, cv.profile, M, W - 2 * M) + 16;
  const section = (title: string, body: () => void) => { const top = y; put("H2", "poster", 19, title, M, SIDE - 8); y = top + 1; body(); y += 9; };
  const entry = (e: { title: string; meta?: string; text?: string; href?: string }) => {
    doc.font("poster").fontSize(15); const w = doc.widthOfString(e.title); const tall = put("H3", "poster", 15, e.title, X, WIDE - 100, { link: e.href, underline: !!e.href });
    if (e.meta) { const keep = y; y += 4.2; put("P", "bold", 9, e.meta, w > WIDE - 130 ? X + WIDE - 100 : X + w + 9, 130, { lineBreak: false }); y = keep; }
    y += tall + 1; if (e.text) y += put("P", "body", 9.6, e.text, X, WIDE); y += 6;
  };
  for (const [k, items] of [["projects", cv.projects], ["experience", cv.experience], ["awards", cv.awards]] as const) section(h[k], () => items.forEach(entry));
  section(h.education, () => cv.education.forEach((e) => entry({ ...e, text: cv.school })));
  section(h.skills, () => cv.skills.forEach((s) => { doc.font("bold").fontSize(9.6); const w = 118; const a = put("P", "bold", 9.6, s.title, X, w), b = (() => { doc.font("body"); return put("P", "body", 9.6, s.text ?? "", X + w, WIDE - w); })(); y += Math.max(a, b) + 2; }));
  section(h.languages, () => { y += 3; y += put("P", "body", 9.6, cv.languages, X, WIDE); });
  if (y > 841.89 - 24) throw new Error(`The ${lang} CV no longer fits on one page (${Math.round(y)} pt).`);
  doc.end();
  return new Response(new Uint8Array(await done), { headers: { "content-type": "application/pdf", "content-disposition": 'inline; filename="boris-savyanov-cv.pdf"' } });
}
