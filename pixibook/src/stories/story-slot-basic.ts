import { Container, Graphics, Ticker } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';
import { TYPES } from '@app/di.types';
import type { RNG } from '@app/services/rng';
import type { Container as DIContainer } from 'inversify';

type SymbolKind = 'cherry' | 'lemon' | 'plum' | 'star' | 'seven';

type ReelState =
  | { kind: 'idle' }
  | { kind: 'spin'; t: number }
  | { kind: 'decel'; t: number; t0: number; dur: number }
  | { kind: 'result'; t: number };

const SYMS: SymbolKind[] = ['cherry', 'lemon', 'plum', 'star', 'seven'];
const SYM_COLORS: Record<SymbolKind, number> = {
  cherry: 0xff4466, lemon: 0xffd400, plum: 0x9b59b6, star: 0xf1c40f, seven: 0xe74c3c,
};

function drawSymbol(g: Graphics, kind: SymbolKind, size: number) {
  const c = SYM_COLORS[kind];
  g.clear();
  const r = size * 0.34;
  switch (kind) {
    case 'cherry':
      g.circle(-r * 0.6, 0, r).fill(c);
      g.circle( r * 0.6, 0, r).fill(c);
      g.moveTo(-r, -r).lineTo(0, -r * 1.6).lineTo(r, -r).stroke({ color: 0x2ecc71, width: 3 });
      break;
    case 'lemon':
      g.ellipse(0, 0, r * 1.4, r).fill(c).stroke({ color: 0xe67e22, width: 3 });
      break;
    case 'plum':
      g.circle(0, 0, r * 1.25).fill(c);
      g.circle(-r * 0.3, -r * 0.9, r * 0.25).fill(0x2ecc71);
      break;
    case 'star': {
      const spikes = 5, inner = r * 0.5, outer = r * 1.2;
      g.moveTo(0, -outer);
      for (let i = 0; i < spikes * 2; i++) {
        const ang = Math.PI * i / spikes;
        const rad = i % 2 ? inner : outer;
        g.lineTo(Math.sin(ang) * rad, -Math.cos(ang) * rad);
      }
      g.closePath().fill(c).stroke({ color: 0xf39c12, width: 3 });
      break;
    }
    case 'seven':
      g.roundRect(-r, -r * 0.9, r * 2, r * 1.6, 8).fill(c);
      g.moveTo(-r * 0.7, -r * 0.6).lineTo(r * 0.7, -r * 0.6).lineTo(-r * 0.2, r * 0.8).stroke({ color: 0xffffff, width: 6 });
      break;
  }
}

class SymbolView extends Container {
  g = new Graphics();
  kind: SymbolKind;
  size: number;
  constructor(kind: SymbolKind, size: number) {
    super();
    this.kind = kind;
    this.size = size;
    this.addChild(this.g);
    drawSymbol(this.g, kind, size);
  }
  setSize(size: number) { this.size = size; drawSymbol(this.g, this.kind, size); }
}

class Reel extends Container {
  symbolSize: number;
  visibleRows: number;
  gap: number;
  strip: SymbolKind[];
  views: SymbolView[] = [];
  maskG = new Graphics();
  yOff = 0;
  speed = 0;
  state: ReelState = { kind: 'idle' };

  constructor(strip: SymbolKind[], visibleRows: number, symbolSize: number, gap = 10) {
    super();
    this.strip = strip;
    this.visibleRows = visibleRows;
    this.symbolSize = symbolSize;
    this.gap = gap;

    const h = visibleRows * (symbolSize + gap) - gap;
    this.maskG.roundRect(-symbolSize * 0.65, -h / 2, symbolSize * 1.3, h, 16).fill(0x000000);
    this.addChild(this.maskG);
    this.mask = this.maskG;

    const pool = visibleRows + 3;
    for (let i = 0; i < pool; i++) {
      const kind = this.strip[i % this.strip.length];
      const sv = new SymbolView(kind, this.symbolSize);
      this.views.push(sv);
      this.addChild(sv);
    }
    this.layout();
  }

  layout() {
    const step = this.symbolSize + this.gap;
    const top = -((this.visibleRows - 1) * step) / 2 - step * 2;
    const bot = -top;
    for (let i = 0; i < this.views.length; i++) {
      const v = this.views[i];
      v.x = 0;
      v.y = -((this.visibleRows - 1) * step) / 2 + i * step + (this.yOff % step);
      if (v.y < top) {
        v.y += step * this.views.length;
        const idx = (this.strip.indexOf(v.kind) + this.views.length) % this.strip.length;
        v.kind = this.strip[idx];
        v.setSize(this.symbolSize);
      } else if (v.y > bot) {
        v.y -= step * this.views.length;
        const idx = (this.strip.indexOf(v.kind) - this.views.length + this.strip.length * 1000) % this.strip.length;
        v.kind = this.strip[idx];
        v.setSize(this.symbolSize);
      }
    }
  }

  start(spinSpeedPx: number) {
    this.speed = spinSpeedPx;
    this.state = { kind: 'spin', t: 0 };
  }

  stopDecel(decelSec: number) {
    this.state = { kind: 'decel', t: 0, t0: 0, dur: Math.max(0.3, decelSec) };
  }

  tick(dt: number, bounce: number) {
    const step = this.symbolSize + this.gap;
    switch (this.state.kind) {
      case 'spin':
        this.state.t += dt;
        this.yOff += this.speed * dt;
        break;
      case 'decel': {
        this.state.t += dt;
        const t = Math.min(1, (this.state.t - this.state.t0) / this.state.dur);
        const k = 1 - Math.pow(1 - t, 3); // cubicOut
        this.yOff += this.speed * dt * Math.max(0.02, k);
        if (t >= 1) {
          const mod = this.yOff % step;
          const snap = mod > step / 2 ? step - mod : -mod;
          this.yOff += snap;
          this.yOff += Math.sign(snap || 1) * bounce * 0.5; // fixed
          this.state = { kind: 'result', t: 0 };
          this.speed = 0;
        }
        break;
      }
      case 'result':
      case 'idle':
      default:
        break;
    }
    this.layout();
  }
}

const controls = [
  { type: 'number', key: 'spinSpeed',  label: 'Spin speed (px/s)', min: 300, max: 2400, step: 10, default: 1200 },
  { type: 'number', key: 'spinTime',   label: 'Spin time (s)',     min: 0.2, max: 5.0,  step: 0.1, default: 1.6 },
  { type: 'number', key: 'decel',      label: 'Decel (s)',         min: 0.2, max: 3.0,  step: 0.1, default: 1.2 },
  { type: 'number', key: 'bounce',     label: 'Bounce',            min: 0.0, max: 16.0, step: 0.5, default: 6.0 },
  { type: 'boolean',key: 'trail',      label: 'Trail (fake blur)', default: false },
] as const;

function getRNG(di: DIContainer): RNG {
  try { return di.get<RNG>(TYPES.RNG); } catch { return { next: () => Math.random() }; }
}

export const SlotBasic: PixiStory<typeof controls> = {
  meta: {
    id: 'slot-basic',
    title: 'Slot Machine (3×3, Graphics)',
    description: 'Stateful slot with smooth spin → decel → stop, only Pixi Graphics.',
    controls,
    assets: []
  },

  create(container, ctx) {
    const rng = getRNG(ctx.di);

    const reelsCount = 3;
    const rows = 3;
    const symSize = Math.min(ctx.app.renderer.height * 0.18, ctx.app.renderer.width * 0.18);
    const gap = Math.round(symSize * 0.12);
    const reelGap = Math.round(symSize * 0.3);

    const frame = new Graphics();
    container.addChild(frame);
    const W = reelsCount * (symSize + gap) + (reelsCount - 1) * (reelGap - gap) + symSize * 0.6;
    const H = rows * (symSize + gap) - gap + symSize * 0.6;
    frame.roundRect(-W / 2, -H / 2, W, H, 24).fill(0x0f172a).stroke({ color: 0x334155, width: 6 });

    const reels: Reel[] = [];
    const stripLen = 32;
    for (let r = 0; r < reelsCount; r++) {
      const strip: SymbolKind[] = Array.from({ length: stripLen }, () => SYMS[Math.floor(rng.next() * SYMS.length)]);
      const reel = new Reel(strip, rows, symSize, gap);
      reel.x = (r - (reelsCount - 1) / 2) * (symSize + reelGap);
      container.addChild(reel);
      reels.push(reel);
    }

    const btn = new Graphics();
    const BTN_W = Math.max(160, symSize * 1.6), BTN_H = 48;
    btn.roundRect(-BTN_W / 2, 0, BTN_W, BTN_H, 12).fill(0x22c55e).stroke({ color: 0x15803d, width: 4 });
    container.addChild(btn);

    const label = new Graphics();
    const drawLabel = () => { label.clear(); label.rect(-BTN_W/2 + 16, 12, BTN_W - 32, 12).fill(0x052e14); };
    drawLabel(); label.y = BTN_H/2; container.addChild(label);

    type GameState = 'idle' | 'spin' | 'decel' | 'result';
    let game: GameState = 'idle';
    let spinTimer: number | undefined;

    function startSpin() {
      if (game !== 'idle' && game !== 'result') return;
      game = 'spin';
      reels.forEach(r => r.start(ctx.controls.spinSpeed));
      if (spinTimer) window.clearTimeout(spinTimer);
      spinTimer = window.setTimeout(() => {
        if (game === 'spin') {
          game = 'decel';
          reels.forEach((r, i) => setTimeout(() => r.stopDecel(ctx.controls.decel), i * 220));
          setTimeout(() => (game = 'result'), ctx.controls.decel * 1000 + 800);
        }
      }, ctx.controls.spinTime * 1000);
    }

    btn.eventMode = 'static'; btn.cursor = 'pointer';
    btn.on('pointertap', startSpin);

    const overlay = new Graphics(); container.addChildAt(overlay, 0);
    container.position.set(ctx.app.renderer.width / 2, ctx.app.renderer.height / 2);

    const tick = (t: Ticker) => {
      const dt = t.deltaMS / 1000;
      overlay.clear();
      if (ctx.controls.trail) {
        overlay.rect(-ctx.app.renderer.width / 2, -ctx.app.renderer.height / 2, ctx.app.renderer.width, ctx.app.renderer.height)
               .fill({ color: 0x0b1220, alpha: 0.07 });
      }
      if (game === 'idle' || game === 'result') {
        const pulse = 1 + Math.sin(ctx.uTime * 3) * 0.03;
        btn.scale.set(pulse, pulse);
      } else {
        btn.scale.set(1, 1);
      }
      reels.forEach(r => r.tick(dt, ctx.controls.bounce));
      container.position.set(ctx.app.renderer.width / 2, ctx.app.renderer.height / 2);
    };
    ctx.app.ticker.add(tick);

    ctx.onChange(() => { /* runtime only */ });

    return () => {
      if (spinTimer) window.clearTimeout(spinTimer);
      ctx.app.ticker.remove(tick);
      container.removeChildren();
      overlay.destroy(); frame.destroy(); btn.destroy(); label.destroy();
      reels.forEach(r => r.destroy({ children: true }));
    };
  }
};
