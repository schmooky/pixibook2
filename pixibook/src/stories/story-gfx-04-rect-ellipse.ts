import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'rx', label: 'Roundness', min: 0, max: 80, step: 1, default: 24 } ] as const;
export const GfxRectsEllipses: PixiStory<typeof controls> = {
  meta: { id: 'gfx-04-rect-ellipse', title: 'Graphics 04 — Rounded rect vs ellipse', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      g.roundRect(W*0.2, H*0.25, 200, 120, ctx.controls.rx).fill(0x22c55e);
      g.ellipse(W*0.65, H*0.35, 120, 70).fill(0xf97316);
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
