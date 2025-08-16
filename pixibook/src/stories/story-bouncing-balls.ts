import { Graphics, Ticker } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';

const controls = [
  { type: 'number', key: 'count', label: 'Ball count', min: 1, max: 200, step: 1, default: 20 },
  { type: 'number', key: 'speed', label: 'Speed', min: 10, max: 600, step: 1, default: 200 },
  { type: 'color', key: 'color', label: 'Color', default: '#22aaff' },
  { type: 'boolean', key: 'trail', label: 'Trail', default: false },
] as const;

export const BouncingBalls: PixiStory<typeof controls> = {
  meta: { id: 'bouncing-balls', title: 'Bouncing Balls', description: 'Basic container demo.', controls },
  create(container, ctx) {
    const g = new Graphics();
    container.addChild(g);

    const balls = Array.from({ length: ctx.controls.count }, () => ({
      x: Math.random() * ctx.app.renderer.width,
      y: Math.random() * ctx.app.renderer.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      r: 10 + Math.random() * 20,
    }));

    function draw(dt: number) {
      const speed = ctx.controls.speed;
      if (!ctx.controls.trail) g.clear();
      const hex = Number(ctx.controls.color.replace('#','0x'));
      for (const b of balls) {
        b.x += b.vx * speed * dt;
        b.y += b.vy * speed * dt;
        if (b.x < b.r || b.x > ctx.app.renderer.width - b.r) b.vx *= -1;
        if (b.y < b.r || b.y > ctx.app.renderer.height - b.r) b.vy *= -1;
        g.circle(b.x, b.y, b.r).fill(hex).stroke({ color: 0x000000, width: 1 });
      }
    }

    const sub = Ticker.shared.add((t) => draw(t.deltaMS / 1000));

    ctx.onChange(() => {
      while (container.children.length) container.removeChild(container.children[0]);
      this.create(container, ctx);
    });

    return () => { Ticker.shared.remove(sub as any); container.removeChildren(); g.destroy(); };
  }
};
