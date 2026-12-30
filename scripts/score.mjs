// Scores test codes from real people. One code per line. Run: npm run score codes.txt
import { readFileSync } from "node:fs";
const all = readFileSync(process.argv[2], "utf8").split("\n").map((l) => l.trim()).filter((l) => l.startsWith("S1,")).map((l) => { const [, by, guess, opened, lead, rewrites, stay, exhibit, longest, why, answer, trace] = l.split(","); return { by, guess, opened, lead: +lead, rewrites: +rewrites, stay, exhibit: +exhibit, longest: +longest, why, answer, trace }; });
const part = (hit, of, need) => `${hit}/${of}${of ? ` (${Math.round(100 * hit / of)}%)` : ""}${need && of ? (hit / of >= need ? "  meets " : "  BELOW ") + need * 100 + "%" : ""}`;
const show = (name, v) => {
  const came = v.filter((x) => x.guess !== "direct"), sealed = came.filter((x) => x.guess !== "none"), stays = v.filter((x) => x.stay !== "unsealed"), said = v.filter((x) => x.answer !== "?");
  console.log(`\n${name}: ${v.length} people`); console.log("  first project sealed ", part(sealed.length, came.length, .8)); console.log("  first project right  ", part(sealed.filter((x) => x.guess === x.opened).length, sealed.length, .9));
  console.log("  longest stay right   ", part(stays.filter((x) => x.stay === "exhibit").length, stays.length, .8)); console.log("  verdict accepted     ", part(said.filter((x) => x.answer === "yes").length, said.length, .8)); console.log("  opened OmniLab first ", part(came.filter((x) => x.opened === "omnilab").length, came.length));
};
const half = Math.ceil(all.length / 2);
show("Everyone", all); show("First half (tune on these)", all.slice(0, half)); show("Second half (decides)", all.slice(half)); for (const by of ["mouse", "touch", "keys"]) show(by, all.filter((x) => x.by === by));
if (all.length < 20) console.log(`\nOnly ${all.length} codes. The plan asks for at least 20, half on phones.`);
