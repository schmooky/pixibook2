import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
export const GfxMasks: PixiStory<readonly []> = {
  meta: { id: 'gfx-09-masks', title: 'Graphics 09 — Masking with Graphics' },
  create(container, ctx) {
    const background = new Graphics();
    const stripes = new Graphics();
    const mask = new Graphics();
    background.rect(0,0, ctx.app.renderer.width, ctx.app.renderer.height).fill(0x0b1220);
    container.addChild(background);
    for (let i=0;i<40;i++) {
      stripes.moveTo(i*40,0).lineTo(i*40+20, ctx.app.renderer.height).stroke({ color: 0x1f2937, width: 20 });
    }
    container.addChild(stripes);
    container.addChild(mask);
    stripes.mask = mask;
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      mask.clear();
      const r = 140 + Math.sin(ctx.uTime) * 40;
      const x = W*0.5 + Math.cos(ctx.uTime*0.6) * 120;
      const y = H*0.5 + Math.sin(ctx.uTime*0.8) * 80;
      mask.circle(x,y,r).fill(0xffffff);
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); background.destroy(); stripes.destroy(); mask.destroy(); };
  }
};
