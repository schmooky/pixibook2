import { Graphics, Ticker } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'count', label: 'Particles', min: 50, max: 2000, step: 10, default: 300 },
  { type: 'number', key: 'speed', label: 'Speed', min: 10, max: 800, step: 1, default: 300 },
] as const;
export const GfxFountain: PixiStory<typeof controls> = {
  meta: { id: 'gfx-16-fountain', title: 'Graphics 16 — Particle fountain', controls },
  create(container, ctx) {
    const g = new Graphics(); container.addChild(g);
    const origin = { x: ctx.app.renderer.width/2, y: ctx.app.renderer.height*0.8 };
    const parts = Array.from({ length: ctx.controls.count }, ()=> ({
      x: origin.x, y: origin.y, vx: (Math.random()-0.5), vy: -Math.random()*1.2 - 0.8, life: Math.random()*2+0.5
    }));
    const tick = (t: Ticker) => {
      const dt = t.deltaMS/1000;
      g.clear();
      for (const p of parts) {
        p.life -= dt;
        if (p.life <= 0) { p.x=origin.x; p.y=origin.y; p.vx=(Math.random()-0.5); p.vy= -Math.random()*1.2 - 0.8; p.life=Math.random()*2+0.5; }
        p.vy += 1.2*dt; // gravity
        p.x += p.vx * ctx.controls.speed * dt;
        p.y += p.vy * ctx.controls.speed * dt;
        g.rect(p.x, p.y, 2, 2).fill(0xffffff);
      }
    };
    ctx.app.ticker.add(tick);
    return () => { ctx.app.ticker.remove(tick); g.destroy(); };
  }
};
