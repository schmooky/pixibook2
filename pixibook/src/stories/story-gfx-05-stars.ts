import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [ { type: 'number', key: 'points', label: 'Points', min: 3, max: 12, step: 1, default: 5 } ] as const;
export const GfxStars: PixiStory<typeof controls> = {
  meta: { id: 'gfx-05-stars', title: 'Graphics 05 — Polygons & Stars', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      const n = Math.floor(ctx.controls.points);
      const outer = 90, inner = 45;
      g.clear();
      g.moveTo(W*0.5, H*0.3 - outer);
      for (let i=1;i<n*2;i++){
        const a = -Math.PI/2 + i*Math.PI/n;
        const r = i%2? inner: outer;
        g.lineTo(W*0.5 + Math.cos(a)*r, H*0.3 + Math.sin(a)*r);
      }
      g.closePath().fill(0xf59e0b).stroke({ color: 0x111111, width: 3 });
      g.polygon([W*0.25-80,H*0.7-60, W*0.25+80,H*0.7-60, W*0.25+100,H*0.7+60, W*0.25-100,H*0.7+60]).fill(0x3b82f6);
    };
    draw(); ctx.onChange(draw);
    return () => g.destroy();
  }
};
