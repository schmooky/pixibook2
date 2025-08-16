import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'count', label: 'Blobs', min: 2, max: 20, step: 1, default: 6 } ] as const;
export const GfxBlobs: PixiStory<typeof controls> = {
  meta: { id: 'gfx-17-blobs', title: 'Graphics 17 — Soft blobs (overlap)', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      for (let i=0;i<ctx.controls.count;i++) {
        const x = W*0.5 + Math.cos(ctx.uTime*0.6 + i)*120;
        const y = H*0.5 + Math.sin(ctx.uTime*0.8 + i*0.7)*80;
        g.circle(x,y, 50).fill({ color: 0x38bdf8, alpha: 0.2 });
      }
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); g.destroy(); };
  }
};
