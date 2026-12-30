// Draws the still images shown before the 3D objects start. Needs the site running and a Chrome binary.
// Run: node scripts/stills.mjs <site address> <path to Chrome> <folder holding puppeteer-core>
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import sharp from "sharp";
const [site, chrome, tools] = process.argv.slice(2), puppeteer = createRequire(tools + "/")("puppeteer-core"), wides = { queen: .6, tanks: 1.05, arc: 2, valley: 1.7 }, pages = { arc: "omnilab", valley: "dishay-vt", queen: "mateo", tanks: "brim" };
const browser = await puppeteer.launch({ executablePath: chrome, args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] }); mkdirSync("public/still", { recursive: true });
await Promise.all(Object.entries(wides).map(async ([kind, wide]) => {
  const page = await browser.newPage(), h = wide > 1 ? 1000 / wide : 1000; await page.setViewport({ width: 1440, height: 1100, deviceScaleFactor: 1 }); await page.goto(`${site}/work/${pages[kind]}`);
  await page.addStyleTag({ content: `.flood{background:none!important}body,html{background:none!important}body *:not(.sculpture,.sculpture *){visibility:hidden}.sculpture,.sculpture canvas{visibility:visible}.sculpture img{visibility:hidden!important}` });
  // Inline, because the page's own !important widths would win over a style sheet.
  await page.$eval(".sculpture", (el, w, h) => { for (const [k, v] of Object.entries({ position: "fixed", inset: "0 auto auto 0", margin: "0", width: `${w}px`, height: `${h}px`, "z-index": "99" })) el.style.setProperty(k, v, "important"); }, Math.round(h * wide), Math.round(h));
  await page.keyboard.press("Shift"); await page.waitForSelector(".sculpture[data-on]", { timeout: 20000 }); await new Promise((r) => setTimeout(r, 1200));
  const png = await (await page.$(".sculpture")).screenshot({ omitBackground: true }); const out = await sharp(png).webp({ quality: 84, alphaQuality: 90 }).toBuffer(); writeFileSync(`public/still/${kind}.webp`, out); console.log(kind, out.length);
}));
await browser.close();
