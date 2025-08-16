import { Graphics, Ticker } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
export const GfxStrokeAnim: PixiStory<readonly []> = {
  meta: { id: 'gfx-12-stroke-anim', title: 'Graphics 12 — Animated stroke width' },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const tick = (t: Ticker) => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const w = 4 + (Math.sin(ctx.uTime*2)+1)*12;
      g.clear();
      g.moveTo(W*0.2, H*0.5).bezierCurveTo(W*0.4, H*0.2, W*0.6, H*0.8, W*0.8, H*0.5).stroke({ color: 0x38bdf8, width: w, cap: 'round' });
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); g.destroy(); };
  }
};
