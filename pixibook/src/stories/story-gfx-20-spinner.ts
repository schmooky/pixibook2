import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'arms', label: 'Arms', min: 4, max: 32, step: 1, default: 12 },
  { type: 'number', key: 'speed', label: 'Speed', min: 0, max: 10, step: 0.01, default: 4 },
] as const;
export const GfxSpinner: PixiStory<typeof controls> = {
  meta: { id: 'gfx-20-spinner', title: 'Graphics 20 — Loader spinner', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const tick = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      const n = Math.floor(ctx.controls.arms);
      for (let i=0;i<n;i++) {
        const a = (i/n)*Math.PI*2 + ctx.uTime*ctx.controls.speed;
        const x1 = W/2 + Math.cos(a)*20, y1 = H/2 + Math.sin(a)*20;
        const x2 = W/2 + Math.cos(a)*80, y2 = H/2 + Math.sin(a)*80;
        g.moveTo(x1,y1).lineTo(x2,y2).stroke({ color: 0xffffff, width: 4, cap: 'round' });
      }
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); g.destroy(); };
  }
};
