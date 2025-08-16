import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'color', key: 'rect',   label: 'Rect',   default: '#3b82f6' },
  { type: 'color', key: 'circle', label: 'Circle', default: '#10b981' },
  { type: 'color', key: 'line',   label: 'Line',   default: '#ef4444' },
] as const;
export const GfxBasics: PixiStory<typeof controls> = {
  meta: { id: 'gfx-01-basics', title: 'Graphics 01 — Basics', description: 'Rect, circle, line with fills & strokes.', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      g.roundRect(W*0.15, H*0.2, 160, 100, 12).fill(Number(ctx.controls.rect.replace('#','0x'))).stroke({ color: 0x111111, width: 2 });
      g.circle(W*0.55, H*0.35, 60).fill(Number(ctx.controls.circle.replace('#','0x'))).stroke({ color: 0x111111, width: 2 });
      g.moveTo(W*0.15, H*0.7).lineTo(W*0.8, H*0.75).stroke({ color: Number(ctx.controls.line.replace('#','0x')), width: 6, cap: 'round' });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
