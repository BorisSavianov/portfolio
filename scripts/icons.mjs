// Makes the PNG and ICO icons from src/app/icon.svg. Run: node scripts/icons.mjs
import { writeFileSync } from "node:fs";
import sharp from "sharp";
const png = (n) => sharp("src/app/icon.svg", { density: 600 }).resize(n, n).png().toBuffer();
writeFileSync("src/app/apple-icon.png", await png(180));
const one = await png(32), head = Buffer.alloc(22); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 32; head[7] = 32; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(one.length, 14); head.writeUInt32LE(22, 18);
writeFileSync("src/app/favicon.ico", Buffer.concat([head, one]));
