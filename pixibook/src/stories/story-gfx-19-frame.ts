import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'w', label: 'Width', min: 100, max: 800, step: 10, default: 420 },
  { type: 'number', key: 'h', label: 'Height', min: 80, max: 600, step: 10, default: 220 },
  { type: 'number', key: 'r', label: 'Radius', min: 0, max: 60, step: 1, default: 18 },
] as const;
export const GfxFrame: PixiStory<typeof controls> = {
  meta: { id: 'gfx-19-frame', title: 'Graphics 19 — Framed panel', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      g.roundRect(W*0.5-ctx.controls.w/2, H*0.5-ctx.controls.h/2, ctx.controls.w, ctx.controls.h, ctx.controls.r)
        .fill(0x0b1220).stroke({ color: 0x334155, width: 6 });
      g.roundRect(W*0.5-ctx.controls.w/2+12, H*0.5-ctx.controls.h/2+12, ctx.controls.w-24, ctx.controls.h-24, Math.max(0, ctx.controls.r-8))
        .stroke({ color: 0x475569, width: 2 });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
