import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'radius', label: 'Radius', min: 20, max: 200, step: 1, default: 120 },
  { type: 'number', key: 'start', label: 'Start (deg)', min: 0, max: 360, step: 1, default: 0 },
  { type: 'number', key: 'end', label: 'End (deg)', min: 0, max: 360, step: 1, default: 270 },
  { type: 'boolean', key: 'pie', label: 'Pie (fill)', default: true },
] as const;
export const GfxArcs: PixiStory<typeof controls> = {
  meta: { id: 'gfx-03-arcs', title: 'Graphics 03 — Arcs & Pies', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const s = ctx.controls.start * Math.PI/180, e = ctx.controls.end*Math.PI/180;
      g.clear();
      if (ctx.controls.pie) { g.moveTo(W*0.5, H*0.5); }
      g.arc(W*0.5, H*0.5, ctx.controls.radius, s, e);
      if (ctx.controls.pie) g.closePath().fill(0x3b82f6); else g.stroke({ color: 0xffffff, width: 6 });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
