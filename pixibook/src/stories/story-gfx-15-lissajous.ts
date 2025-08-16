import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'a', label: 'a', min: 1, max: 10, step: 1, default: 3 },
  { type: 'number', key: 'b', label: 'b', min: 1, max: 10, step: 1, default: 2 },
  { type: 'number', key: 'delta', label: 'delta', min: 0, max: 3.14, step: 0.01, default: 0.5 },
] as const;
export const GfxLissajous: PixiStory<typeof controls> = {
  meta: { id: 'gfx-15-lissajous', title: 'Graphics 15 — Lissajous curves', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const A = Math.min(W,H)*0.35; const B = A;
      const a = Math.floor(ctx.controls.a); const b = Math.floor(ctx.controls.b);
      const d = ctx.controls.delta;
      g.clear(); g.moveTo(W/2, H/2);
      for (let t=0;t<Math.PI*2;t+=0.01) {
        const x = W/2 + Math.sin(a*t + d)*A;
        const y = H/2 + Math.sin(b*t)*B;
        g.lineTo(x,y);
      }
      g.stroke({ color: 0xf43f5e, width: 3 });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
