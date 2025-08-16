export interface TimeService {
  now(): number;
  hrtime(): number; // seconds since app start (hi-res)
}
export class DefaultTimeService implements TimeService {
  private start = performance.now();
  now() { return Date.now(); }
  hrtime() { return (performance.now() - this.start) / 1000; }
}
