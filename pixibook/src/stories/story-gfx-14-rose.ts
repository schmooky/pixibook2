import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'k', label: 'k (petals)', min: 1, max: 12, step: 1, default: 5 } ] as const;
export const GfxPolarRose: PixiStory<typeof controls> = {
  meta: { id: 'gfx-14-polar-rose', title: 'Graphics 14 — Polar rose', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const R = Math.min(W,H)*0.35;
      const k = Math.max(1, Math.floor(ctx.controls.k));
      g.clear(); g.moveTo(W/2, H/2);
      for (let i=0;i<=720;i++) {
        const t = i*Math.PI/180; const r = R*Math.sin(k*t);
        g.lineTo(W/2 + Math.cos(t)*r, H/2 + Math.sin(t)*r);
      }
      g.stroke({ color: 0x22c55e, width: 3 });
    };
    tick(); ctx.onChange(tick);
    return () => g.destroy();
  }
};
