/** Three short sounds, made in code and off until the visitor turns them on. */
let ctx: AudioContext | undefined;
export function play(kind: "seal" | "break" | "open", on: boolean) {
  if (!on) return; ctx ??= new AudioContext(); if (ctx.state === "suspended") void ctx.resume();
  const t = ctx.currentTime, out = ctx.createGain(); out.connect(ctx.destination);
  const tone = (type: OscillatorType, from: number, to: number, len: number, loud: number, at = 0) => { const o = ctx!.createOscillator(), g = ctx!.createGain(); o.type = type; o.frequency.setValueAtTime(from, t + at); o.frequency.exponentialRampToValueAtTime(to, t + at + len); g.gain.setValueAtTime(loud, t + at); g.gain.exponentialRampToValueAtTime(.0001, t + at + len); o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len); };
  const hiss = (len: number, loud: number, freq: number) => { const b = ctx!.createBuffer(1, ctx!.sampleRate * len, ctx!.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; const s = ctx!.createBufferSource(), f = ctx!.createBiquadFilter(), g = ctx!.createGain(); s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; g.gain.value = loud; s.connect(f).connect(g).connect(out); s.start(t); };
  if (kind === "seal") { tone("sine", 150, 48, .16, .5); hiss(.05, .35, 900); }
  if (kind === "break") { hiss(.09, .4, 2600); tone("triangle", 420, 180, .07, .12); }
  if (kind === "open") { tone("sine", 196, 392, .13, .22); tone("sine", 588, 584, .34, .1, .1); }
}
