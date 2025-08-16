import { Sprite, Texture, Shader } from 'pixi.js';
import type { PixiStory } from '@pixibook/types';

const controls = [
  { type: 'number', key: 'hue',        label: 'Hue',        min: 0,   max: 1,    step: 0.001, default: 0.6 },
  { type: 'number', key: 'speed',      label: 'Speed',      min: 0,   max: 2,    step: 0.01,  default: 1.0 },
  { type: 'number', key: 'distort',    label: 'Distort',    min: 0,   max: 4,    step: 0.01,  default: 1.4 },
  { type: 'number', key: 'scale',      label: 'Scale',      min: 0.5, max: 2.0,  step: 0.01,  default: 1.0 },
  { type: 'number', key: 'brightness', label: 'Brightness', min: 0.5, max: 2.0,  step: 0.01,  default: 1.0 },
  { type: 'number', key: 'grain',      label: 'Grain',      min: 0.0, max: 0.2,  step: 0.001, default: 0.03 },
] as const;

const frag = `precision mediump float;
uniform vec2  uResolution;
uniform float uTime;
uniform float uHue;
uniform float uSpeed;
uniform float uDistort;
uniform float uScale;
uniform float uBrightness;
uniform float uGrain;
vec3 h2rgb(float h) { return 0.5 + 0.5 * cos(6.28318 * (h + vec3(0.0, 0.33, 0.66))); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453123); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p);
  float a=hash(i), b=hash(i+vec2(1.0,0.0)), c=hash(i+vec2(0.0,1.0)), d=hash(i+vec2(1.0,1.0));
  vec2 u=f*f*(3.0-2.0*f);
  return mix(a,b,u.x)+(c-a)*u.y*(1.0-u.x)+(d-b)*u.x*u.y;
}
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=0.5; } return v; }
void main(){
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  vec2 p = (uv - 0.5) * vec2(uResolution.x/uResolution.y,1.0) * uScale;
  float t = uTime * uSpeed;
  float n = fbm(p + vec2(0.0, t * 0.1));
  float wiggle = 0.4 + 0.6 * sin(3.0 * p.y + t + uDistort * n);
  float band = smoothstep(0.0, 1.0, sin(6.0 * p.x + wiggle * 4.0 + t));
  float mask = pow(band, 2.0) * (0.4 + 0.6 * n);
  vec3 base = h2rgb(uHue) * uBrightness;
  vec3 col = base * mask;
  float g = (hash(gl_FragCoord.xy + uTime * 10.0) - 0.5) * uGrain;
  col += g;
  gl_FragColor = vec4(col, 1.0);
}`;

export const AuroraRibbons: PixiStory<typeof controls> = {
  meta: { id: 'aurora-ribbons', title: 'Aurora Ribbons (Shader + Time)', controls },
  create(container, ctx) {
    const quad = new Sprite(Texture.WHITE);
    quad.width = ctx.app.renderer.width;
    quad.height = ctx.app.renderer.height;

    const uniforms = {
      uResolution: new Float32Array([ctx.app.renderer.width, ctx.app.renderer.height]),
      uTime: 0,
      uHue: ctx.controls.hue,
      uSpeed: ctx.controls.speed,
      uDistort: ctx.controls.distort,
      uScale: ctx.controls.scale,
      uBrightness: ctx.controls.brightness,
      uGrain: ctx.controls.grain,
    };

    const shader = Shader.from({ gl: { fragment: frag } }, uniforms);
    quad.shader = shader;
    container.addChild(quad);

    const tick = () => {
      uniforms.uTime       = ctx.uTime;
      uniforms.uHue        = ctx.controls.hue;
      uniforms.uSpeed      = ctx.controls.speed;
      uniforms.uDistort    = ctx.controls.distort;
      uniforms.uScale      = ctx.controls.scale;
      uniforms.uBrightness = ctx.controls.brightness;
      uniforms.uGrain      = ctx.controls.grain;
      uniforms.uResolution[0] = ctx.app.renderer.width;
      uniforms.uResolution[1] = ctx.app.renderer.height;
      quad.width = ctx.app.renderer.width;
      quad.height = ctx.app.renderer.height;
    };
    ctx.app.ticker.add(tick);

    return () => { ctx.app.ticker.remove(tick); quad.destroy(); };
  }
};
