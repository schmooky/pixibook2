import { Graphics } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
export const GfxHitAreas: PixiStory<readonly []> = {
  meta: { id: 'gfx-11-hit', title: 'Graphics 11 — Hit areas & interaction' },
  create(container, ctx) {
    const button = new Graphics();
    button.roundRect(-120,-40,240,80,16).fill(0x22c55e).stroke({ color: 0x14532d, width: 4 });
    button.position.set(ctx.app.renderer.width/2, ctx.app.renderer.height/2);
    button.eventMode = 'static'; button.cursor = 'pointer';
    container.addChild(button);
    button.on('pointerenter', () => button.tint = 0x88ff88 as any);
    button.on('pointerleave', () => button.tint = 0xffffff as any);
    button.on('pointerdown', () => button.scale.set(0.95));
    button.on('pointerup',   () => button.scale.set(1));
    return () => button.destroy();
  }
};
