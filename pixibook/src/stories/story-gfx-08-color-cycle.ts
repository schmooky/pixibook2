import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'speed', label: 'Speed', min: 0, max: 5, step: 0.01, default: 1.5 } ] as const;
export const GfxColorCycle: PixiStory<typeof controls> = {
  meta: { id: 'gfx-08-color-cycle', title: 'Graphics 08 — Color cycling', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const t = ctx.uTime * ctx.controls.speed;
      const hue = (Math.sin(t)*0.5+0.5) * 0xFFFFFF;
      g.clear();
      g.roundRect(W*0.3, H*0.25, W*0.4, H*0.5, 24).fill((hue|0) & 0xFFFFFF);
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); g.destroy(); };
  }
};
