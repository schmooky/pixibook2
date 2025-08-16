import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
export const GfxClipRect: PixiStory<readonly []> = {
  meta: { id: 'gfx-10-clip-rect', title: 'Graphics 10 — Rectangular clip (mask)' },
  create(container, ctx) {
    const content = new Graphics();
    const clip = new Graphics();
    container.addChild(content, clip);
    content.mask = clip;
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      content.clear();
      for (let i=0;i<20;i++) {
        const y = (i/20)*H; content.moveTo(0,y).lineTo(W,y).stroke({ color: 0x334155, width: 2 });
      }
      clip.clear().roundRect(W*0.25, H*0.25, W*0.5, H*0.5, 18).fill(0xffffff);
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); content.destroy(); clip.destroy(); };
  }
};
