import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'width', label: 'Width', min: 1, max: 40, step: 1, default: 10 },
  { type: 'select', key: 'cap', label: 'Cap', options: ['butt','round','square'], default: 'round' },
  { type: 'select', key: 'join', label: 'Join', options: ['miter','round','bevel'], default: 'round' },
  { type: 'number', key: 'miter', label: 'Miter limit', min: 1, max: 20, step: 1, default: 10 },
] as const;
export const GfxStrokes: PixiStory<typeof controls> = {
  meta: { id: 'gfx-02-strokes', title: 'Graphics 02 — Stroke styles', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      const style = { color: 0xffffff, width: ctx.controls.width, cap: ctx.controls.cap as any, join: ctx.controls.join as any, miterLimit: ctx.controls.miter };
      g.moveTo(W*0.1, H*0.2).lineTo(W*0.6, H*0.2).stroke(style);
      g.moveTo(W*0.1, H*0.35).lineTo(W*0.35, H*0.35).lineTo(W*0.6, H*0.5).stroke(style);
      g.moveTo(W*0.1, H*0.6).lineTo(W*0.6, H*0.6).lineTo(W*0.6, H*0.85).stroke(style);
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
