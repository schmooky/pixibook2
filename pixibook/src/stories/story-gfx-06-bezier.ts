import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'cx1', label: 'cx1', min: 0, max: 1, step: 0.01, default: 0.2 },
  { type: 'number', key: 'cy1', label: 'cy1', min: 0, max: 1, step: 0.01, default: 0.1 },
  { type: 'number', key: 'cx2', label: 'cx2', min: 0, max: 1, step: 0.01, default: 0.8 },
  { type: 'number', key: 'cy2', label: 'cy2', min: 0, max: 1, step: 0.01, default: 0.9 },
] as const;
export const GfxBezier: PixiStory<typeof controls> = {
  meta: { id: 'gfx-06-bezier', title: 'Graphics 06 — Cubic Bezier', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const p0 = [W*0.15, H*0.7], p3 = [W*0.85, H*0.7];
      const p1 = [W*ctx.controls.cx1, H*ctx.controls.cy1], p2 = [W*ctx.controls.cx2, H*ctx.controls.cy2];
      g.clear();
      g.moveTo(p0[0], p0[1]).bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]).stroke({ color: 0xffffff, width: 6 });
      g.circle(p1[0], p1[1], 6).fill(0x22c55e);
      g.circle(p2[0], p2[1], 6).fill(0x22c55e);
      g.moveTo(p0[0], p0[1]).lineTo(p1[0], p1[1]).stroke({ color: 0x22c55e, width: 2 });
      g.moveTo(p3[0], p3[1]).lineTo(p2[0], p2[1]).stroke({ color: 0x22c55e, width: 2 });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
