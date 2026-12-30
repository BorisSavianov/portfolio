// Runs the site's own seal rule (src/mind/rest.ts) on simulated visitors. How they behave is ASSUMED, not measured:
// this checks that the code follows the rule. It is never an accuracy claim. Run: npm run simulate
import { LEAD, Rest } from "../src/mind/rest.ts";
let s = 7; const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32, N = () => Math.sqrt(-2 * Math.log(R() || 1e-9)) * Math.cos(6.2832 * R()), logn = (m: number, d: number) => m * Math.exp(d * N());
const rows = [[470, 640], [640, 724], [724, 808], [808, 892], [892, 976]];
const pick = (w: number[]) => { let r = R() * w.reduce((a, b) => a + b), i = 0; while ((r -= w[i]) > 0) i++; return i; };
function visit(share: number[], slow: number) {
  const goal = pick(share), pts: number[][] = []; let t = 0, x = 200 + R() * 900, y = 60 + R() * 400;
  const move = (tx: number, ty: number) => { const d = Math.hypot(tx - x, ty - y), T = 120 + 150 * Math.log2(d / 60 + 1) * logn(1, .2), x0 = x, y0 = y; for (let k = 16; k <= T; k += 16) { const u = k / T, q = 10 * u ** 3 - 15 * u ** 4 + 6 * u ** 5; pts.push([t + k, x0 + (tx - x0) * q + N(), y0 + (ty - y0) * q + N()]); } t += T; x = tx; y = ty; };
  const rest = (ms: number) => { for (let k = 16; k <= ms; k += 16) pts.push([t + k, x + N() * .6, y + N() * .6]); t += ms; }, at = (i: number) => [60 + R() * 380, rows[i][0] + (rows[i][1] - rows[i][0]) * (.25 + R() * .5)] as const;
  if (R() > .35) for (let k = 0, n = 1 + Math.floor(R() * 3); k < n; k++) { move(...at(Math.floor(R() * 5))); rest(logn(650 * slow, .5)); }
  move(...at(goal)); rest(logn(420 * slow, .45)); return { goal, pts, click: t };
}
for (const [name, slow] of [["usual pace", 1], ["twice as fast", .5], ["slower", 1.6]] as const) {
  let sealed = 0, right = 0; const n = 20000;
  for (let i = 0; i < n; i++) {
    const v = visit([45, 18, 15, 12, 10], slow); let standing: { row: number; t: number } | null = null, now = 0, last: number[] | undefined;
    const rule = new Rest<number>((row) => { standing = { row, t: now }; }, () => { standing = null; });
    for (const [t, x, y] of v.pts) { now = t; const row = rows.findIndex(([a, b]) => y > a && y < b); rule.on(t, row < 0 ? null : row, last ? Math.hypot(x - last[1], y - last[2]) / Math.max(t - last[0], 4) : 0); rule.tick(t); last = [t, x, y]; }
    const got = standing as { row: number; t: number } | null; if (got && v.click - got.t >= LEAD) { sealed++; if (got.row === v.goal) right++; }
  }
  console.log(`${name}: sealed ${(100 * sealed / n).toFixed(0)}%, right when sealed ${(100 * right / sealed).toFixed(1)}%`);
}
