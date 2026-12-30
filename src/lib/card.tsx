import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 }, contentType = "image/png";
const load = (n: string) => readFile(join(process.cwd(), "assets/fonts", `${n}.ttf`));
/** Colours match globals.css. --em there is the width of each name; it sets the size of the name here too. */
export const floods = { omnilab: ["#0d5c56", "#fff", 2.72], "dishay-vt": ["#4b3f86", "#fff", 3.14], mateo: ["#b83417", "#fff", 2.02], brim: ["#dfe2f2", "#181a2c", 1.49], elia: ["#1f5f2e", "#fff", 1.39] } as const;

/** A share image: the page's big name on its colour, beside the black panel and one closed seal. */
export async function card({ name, em, line, back, ink, seal, sealed }: { name: string[]; em: number; line: string; back: string; ink: string; seal: string; sealed: string }) {
  const [poster, body] = await Promise.all([load("poster-900"), load("body-400")]), room = 900 - 2 * 44, big = Math.min(330, room / em);
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: back, color: ink, fontFamily: "body" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: 900, padding: "0 44px 44px" }}>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "poster", fontSize: big, lineHeight: .84, letterSpacing: "-.012em", whiteSpace: "nowrap" }}>{name.map((n) => <span key={n}>{n}</span>)}</div>
        <div style={{ display: "flex", marginTop: 30, fontSize: 32, lineHeight: 1.3 }}>{line}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", width: 300, padding: 28, background: "#000", color: "#fff" }}>
        <div style={{ display: "flex", flexDirection: "column", padding: "18px 20px 20px", background: "#4a2cf0" }}><span style={{ fontFamily: "poster", fontSize: 42, lineHeight: 1 }}>{seal}</span><span style={{ marginTop: 8, fontSize: 22 }}>{sealed}</span></div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "poster", data: poster, weight: 900 }, { name: "body", data: body, weight: 400 }] },
  );
}
