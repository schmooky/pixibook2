import type { PixiStory } from '@pixibook/types';
import { BouncingBalls } from './story-bouncing-balls';
import { RNGParticles } from './story-rng-particles';
import { AuroraRibbons } from './story-aurora-ribbons';
import { SlotBasic } from './story-slot-basic';

// Graphics tutorial series (20)
import { GfxBasics } from './story-gfx-01-basics';
import { GfxStrokes } from './story-gfx-02-strokes';
import { GfxArcs } from './story-gfx-03-arcs';
import { GfxRectsEllipses } from './story-gfx-04-rect-ellipse';
import { GfxStars } from './story-gfx-05-stars';
import { GfxBezier } from './story-gfx-06-bezier';
import { GfxTransforms } from './story-gfx-07-transforms';
import { GfxColorCycle } from './story-gfx-08-color-cycle';
import { GfxMasks } from './story-gfx-09-masks';
import { GfxClipRect } from './story-gfx-10-clip-rect';
import { GfxHitAreas } from './story-gfx-11-hit';
import { GfxStrokeAnim } from './story-gfx-12-stroke-anim';
import { GfxGrid } from './story-gfx-13-grid';
import { GfxPolarRose } from './story-gfx-14-rose';
import { GfxLissajous } from './story-gfx-15-lissajous';
import { GfxFountain } from './story-gfx-16-fountain';
import { GfxBlobs } from './story-gfx-17-blobs';
import { GfxDashed } from './story-gfx-18-dashed';
import { GfxFrame } from './story-gfx-19-frame';
import { GfxSpinner } from './story-gfx-20-spinner';

export const stories: PixiStory<any>[] = [
  // Demos
  BouncingBalls, RNGParticles, AuroraRibbons, SlotBasic,
  // Tutorials
  GfxBasics, GfxStrokes, GfxArcs, GfxRectsEllipses, GfxStars, GfxBezier, GfxTransforms, GfxColorCycle,
  GfxMasks, GfxClipRect, GfxHitAreas, GfxStrokeAnim, GfxGrid, GfxPolarRose, GfxLissajous, GfxFountain,
  GfxBlobs, GfxDashed, GfxFrame, GfxSpinner
];
