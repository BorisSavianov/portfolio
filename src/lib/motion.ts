export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const wait = (ms: number) => new Promise<void>((ok) => setTimeout(ok, still() ? Math.min(ms, 120) : ms));
