export interface RNG { next(): number; } // 0..1
export class Mulberry32 implements RNG {
  private seed: number;
  constructor(seed = 123456789) { this.seed = seed >>> 0; }
  next(): number {
    let t = this.seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
}
