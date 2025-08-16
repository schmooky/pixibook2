import { Graphics, Container } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
const controls = [
  { type: 'number', key: 'rot', label: 'Rotation (rad)', min: -3.14, max: 3.14, step: 0.01, default: 0.5 },
  { type: 'number', key: 'scale', label: 'Scale', min: 0.2, max: 3, step: 0.01, default: 1 },
] as const;
export const GfxTransforms: PixiStory<typeof controls> = {
  meta: { id: 'gfx-07-transforms', title: 'Graphics 07 — Transforms', controls },
  create(container, ctx) {
    const group = new Container(); container.addChild(group);
    const box = new Graphics(); group.addChild(box);
    const pin = new Graphics(); group.addChild(pin);
    const draw = () => {
      const W = ctx.app.renderer.width, H = ctx.app.renderer.height;
      group.position.set(W*0.5, H*0.5);
      group.rotation = ctx.controls.rot;
      group.scale.set(ctx.controls.scale);
      box.clear().roundRect(-100, -60, 200, 120, 16).fill(0x38bdf8).stroke({ color: 0x111, width: 3 });
      pin.clear().circle(0,0,4).fill(0xffffff);
    };
    draw(); ctx.onChange(draw);
    return () => group.destroy({ children: true });
  }
};
