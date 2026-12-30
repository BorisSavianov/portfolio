import {
  AmbientLight, BoxGeometry, BufferAttribute, CatmullRomCurve3, Color, DataTexture, DirectionalLight, DoubleSide, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshToonMaterial,
  NearestFilter, PerspectiveCamera, PlaneGeometry, RedFormat, Scene, SphereGeometry, TubeGeometry, Vector2, Vector3, WebGLRenderer,
} from "three";
import valley from "./valley.json";

export type Kind = "arc" | "valley" | "queen" | "tanks";
type Pose = { x: number; y: number; z: number };

const ramp = new DataTexture(new Uint8Array([20, 95, 255]), 3, 1, RedFormat);
ramp.minFilter = ramp.magFilter = NearestFilter; ramp.needsUpdate = true;
const toon = (color: number, more = {}) => new MeshToonMaterial({ color, gradientMap: ramp, ...more });

function queen(g: Group) {
  const m = toon(0xffffff), pts = [[0, 0], [1.32, 0], [1.32, .42], [1.12, .5], [1.12, .72], [.86, .9], [.62, 1.3], [.46, 2.1], [.43, 2.8], [.52, 3.2], [.86, 3.3], [.86, 3.52], [.6, 3.6], [.62, 3.8], [.98, 4.75], [.8, 4.72], [.5, 4.5], [0, 4.5]];
  g.add(new Mesh(new LatheGeometry(pts.map(([x, y]) => new Vector2(x, y)), 64), m));
  for (let i = 0; i < 8; i++) { const b = new Mesh(new SphereGeometry(.17, 18, 12), m), a = (i / 8) * Math.PI * 2; b.position.set(Math.cos(a) * .94, 4.86, Math.sin(a) * .94); g.add(b); }
  const top = new Mesh(new SphereGeometry(.3, 22, 16), m); top.position.y = 4.78; g.add(top); g.position.y = -2.55;
}
/** OmniLab's two throws: the original as a solid arc, the changed world as a dotted one. */
function arc(g: Group) {
  const m = toon(0xffffff), at = (len: number, h: number, u: number) => new Vector3(-4.6 + len * u, 4 * h * u * (1 - u), 0);
  g.add(new Mesh(new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => at(4.6, 1.7, i / 23))), 60, .13, 12), m));
  const small = new Mesh(new SphereGeometry(.42, 28, 20), m); small.position.copy(at(4.6, 1.7, 1)); g.add(small);
  for (let i = 1; i < 17; i++) { const d = new Mesh(new SphereGeometry(.1, 12, 10), toon(0xffcf33)); d.position.copy(at(9.2, 3.4, i / 17)); g.add(d); }
  const ball = new Mesh(new SphereGeometry(.62, 32, 24), toon(0xffcf33)); ball.position.copy(at(9.2, 3.4, 1)); g.add(ball); g.position.y = -1.5;
}
/** The real hills around Veliko Tarnovo, cut into steps like a paper model. */
function hills(g: Group) {
  const { n, lo, hi, h } = valley, geo = new PlaneGeometry(9.6, 9.6, n - 1, n - 1), p = geo.attributes.position, colour = new Float32Array(p.count * 3), c = new Color(), low = new Color(0x2a2160), high = new Color(0xe9e4ff);
  for (let i = 0; i < p.count; i++) { const v = (h[i] - lo) / (hi - lo), s = Math.round(v * 9) / 9; p.setZ(i, s * 2.1); c.copy(low).lerp(high, s).toArray(colour, i * 3); }
  geo.setAttribute("color", new BufferAttribute(colour, 3)); const flat = geo.toNonIndexed(); flat.computeVertexNormals(); geo.dispose();
  const land = new Mesh(flat, toon(0xffffff, { vertexColors: true, side: DoubleSide })); land.rotation.x = -Math.PI / 2;
  const smog = new Mesh(new PlaneGeometry(9.6, 9.6), new MeshBasicMaterial({ color: 0xe0b68c, transparent: true, opacity: .8 })); smog.rotation.x = -Math.PI / 2; smog.position.y = .62;
  g.add(land, smog); g.position.y = -.9;
}
function tanks(g: Group) {
  for (const [x, colour, full] of [[-1.55, 0xee4366, .35], [1.55, 0x5b50e0, .49]]) {
    const back = new Mesh(new BoxGeometry(2.6, 5, 1.6), toon(0xffffff, { transparent: true, opacity: .5, depthWrite: false })), liquid = new Mesh(new BoxGeometry(2.44, 5 * full, 1.44), toon(colour, { transparent: true })); liquid.renderOrder = 2;
    back.position.x = liquid.position.x = x; liquid.position.y = -2.5 + 2.5 * full + .05; back.renderOrder = 1; g.add(liquid, back);
  }
}
const kinds: Record<Kind, { build: (g: Group) => void; rest: Pose; fov: number; reach: Pose }> = {
  queen: { build: queen, rest: { x: .22, y: 0, z: -.16 }, fov: 24, reach: { x: .5, y: 0, z: -.14 } },
  arc: { build: arc, rest: { x: .1, y: -.42, z: 0 }, fov: 24, reach: { x: .25, y: .7, z: 0 } },
  valley: { build: hills, rest: { x: .42, y: -.6, z: 0 }, fov: 41, reach: { x: .24, y: .7, z: 0 } },
  tanks: { build: tanks, rest: { x: .22, y: -.5, z: 0 }, fov: 28, reach: { x: .3, y: .8, z: 0 } },
};

/** Width over height at which each object just fits. scripts/stills.mjs draws the still images at the same shape. */
export const wides: Record<Kind, number> = { queen: .6, tanks: 1.05, arc: 2, valley: 1.7 };

/** Draws one object. It renders only while visible and moving. */
export function mount(canvas: HTMLCanvasElement, kind: Kind) {
  const { build, rest, fov, reach } = kinds[kind], gl = new WebGLRenderer({ canvas, alpha: true, antialias: true }), scene = new Scene(), cam = new PerspectiveCamera(fov, 1, .1, 60), g = new Group(), turn = new Group();
  build(g); turn.add(g); const sun = new DirectionalLight(0xffffff, 3.2); sun.position.set(-5, 6, 6); scene.add(turn, sun, new AmbientLight(0xffffff, .55)); cam.position.set(0, 1.1, 15); cam.lookAt(0, 0, 0);
  const now = { ...rest }, to = { ...rest }; let raf = 0, on = false; const touch = matchMedia("(pointer: coarse)").matches, wide = wides[kind];
  const paint = () => { turn.rotation.set(now.x, now.y, now.z); gl.render(scene, cam); };
  const step = () => { let d = 0; for (const k of ["x", "y", "z"] as const) { now[k] += (to[k] - now[k]) * .08; d += Math.abs(to[k] - now[k]); } paint(); raf = on && d > .0008 ? requestAnimationFrame(step) : 0; };
  const wake = () => { if (on && !raf) raf = requestAnimationFrame(step); };
  const lean = (u: number, v: number) => { to.x = rest.x + reach.x * v; to.y = rest.y + reach.y * u; to.z = rest.z + reach.z * u; wake(); };
  const move = (e: PointerEvent) => { if (e.pointerType !== "touch") lean(e.clientX / innerWidth - .4, e.clientY / innerHeight - .4); };
  const scroll = () => { const r = canvas.getBoundingClientRect(), k = (r.top + r.height / 2) / innerHeight - .5; lean(k * .9, k * .5); };
  const size = new ResizeObserver(() => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setSize(w, h, false); cam.aspect = w / h; cam.zoom = Math.min(1, cam.aspect / wide); cam.updateProjectionMatrix(); paint(); });
  const seen = new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); });
  size.observe(canvas); seen.observe(canvas);
  if (touch) addEventListener("scroll", scroll, { passive: true }); else addEventListener("pointermove", move, { passive: true });
  return () => { cancelAnimationFrame(raf); size.disconnect(); seen.disconnect(); removeEventListener("scroll", scroll); removeEventListener("pointermove", move); scene.traverse((o) => { if (o instanceof Mesh) { o.geometry.dispose(); o.material.dispose(); } }); gl.dispose(); };
}
