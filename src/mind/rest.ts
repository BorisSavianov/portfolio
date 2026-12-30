/**
 * The first seal's rule, "last seal standing". Resting on a project writes a seal, leaving it breaks the seal.
 * Time is passed in, so scripts/simulate.mts can run the same code the site runs.
 */
export const REST = 120, FAST = .25, LEAD = 150;

export class Rest<T> {
  private at: T | null = null; private since = 0; private entered = 0; private sealed = false;
  private write: (what: T) => void; private wipe: () => void; private log: (what: T, ms: number) => void;
  constructor(write: (what: T) => void, wipe: () => void, log: (what: T, ms: number) => void = () => {}) { this.write = write; this.wipe = wipe; this.log = log; }
  /** The visitor is on `what` at time `t`, moving at `speed` pixels per millisecond. Returns when to call `tick`, if at all. */
  on(t: number, what: T | null, speed = 0) {
    if (what !== this.at) {
      if (this.at !== null) this.log(this.at, Math.round(t - this.entered));
      if (this.sealed) this.wipe();
      this.at = what; this.since = this.entered = t; this.sealed = false;
    } else if (speed > FAST) this.since = t;
    return what === null || this.sealed ? null : this.since + REST;
  }
  tick(t: number) { if (this.at !== null && !this.sealed && t - this.since >= REST - 1) { this.sealed = true; this.write(this.at); } }
}
