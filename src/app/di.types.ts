export const TYPES = {
  TimeService: Symbol.for('TimeService'),
  AssetService: Symbol.for('AssetService'),
  RNG: Symbol.for('RNG'),
} as const;
export type TokenKeys = keyof typeof TYPES;
