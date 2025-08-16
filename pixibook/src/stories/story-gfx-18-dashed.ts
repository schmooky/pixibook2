import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'dash', label: 'Dash', min: 4, max: 60, step: 1, default: 16 },
  { type: 'number', key: 'gap', label: 'Gap', min: 2, max: 60, step: 1, default: 8 },
] as const;
function dashedLine(g: Graphics, x1:number,y1:number,x2:number,y2:number, dash:number, gap:number, color:number, width:number) {
  const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy);
  const nx=dx/len, ny=dy/len;
  let dist=0;
  while (dist < len) {
    const d = Math.min(dash, len - dist);
    g.moveTo(x1+nx*dist, y1+ny*dist).lineTo(x1+nx*(dist+d), y1+ny*(dist+d)).stroke({ color, width, cap: 'butt' });
    dist += dash + gap;
  }
}
export const GfxDashed: PixiStory<typeof controls> = {
  meta: { id: 'gfx-18-dashed', title: 'Graphics 18 — Dashed lines (manual)', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      g.clear();
      dashedLine(g, W*0.1,H*0.3, W*0.9,H*0.3, ctx.controls.dash, ctx.controls.gap, 0xffffff, 4);
      dashedLine(g, W*0.1,H*0.6, W*0.9,H*0.8, ctx.controls.dash, ctx.controls.gap, 0x22c55e, 8);
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
