import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'step', label: 'Grid step', min: 8, max: 80, step: 1, default: 32 } ] as const;
export const GfxGrid: PixiStory<typeof controls> = {
  meta: { id: 'gfx-13-grid', title: 'Graphics 13 — Grid & guides', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const s = ctx.controls.step;
      g.clear();
      for (let x=0;x<=W;x+=s) g.moveTo(x,0).lineTo(x,H).stroke({ color: 0x1f2937, width: 1 });
      for (let y=0;y<=H;y+=s) g.moveTo(0,y).lineTo(W,y).stroke({ color: 0x1f2937, width: 1 });
      g.moveTo(0,0).lineTo(W,H).stroke({ color: 0x334155, width: 2 });
      g.moveTo(W,0).lineTo(0,H).stroke({ color: 0x334155, width: 2 });
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
