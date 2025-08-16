import 'reflect-metadata';
import { Application, Container as PixiContainer, Ticker } from 'pixi.js';
import { stories } from '@pixibook/stories';
import type { PixiStory } from '@pixibook/types';
import { renderControls } from '@pixibook/lib/controls';
import { onRouteChange, pushRoute, getRoute } from '@pixibook/lib/router';
import { downloadAllAssets } from '@pixibook/lib/assets';
import { buildPixiBookContainer } from '@pixibook/di/container';

const appRoot = document.getElementById('app')!;

const layout = document.createElement('div'); layout.className = 'layout';
const header = document.createElement('header');
header.innerHTML = '<strong>PixiBook</strong><span class="status">— embedded in your app via DI</span>';
const toolbar = document.createElement('div'); toolbar.className = 'toolbar';
const downloadBtn = document.createElement('button'); downloadBtn.textContent = 'Download assets';
const reloadBtn = document.createElement('button'); reloadBtn.textContent = 'Reset story';
const zoomOutBtn = document.createElement('button'); zoomOutBtn.textContent = '−';
const zoomInBtn  = document.createElement('button'); zoomInBtn .textContent = '+';
const zoomResetBtn = document.createElement('button'); zoomResetBtn.textContent = '100%';
toolbar.append(downloadBtn, reloadBtn, zoomOutBtn, zoomInBtn, zoomResetBtn); header.appendChild(toolbar);

const sidebar = document.createElement('aside'); sidebar.className = 'sidebar';
const storyList = document.createElement('div'); storyList.className = 'story-list'; sidebar.appendChild(storyList);

const content = document.createElement('main'); content.className = 'content';
const controlsWrap = document.createElement('div'); controlsWrap.className = 'controls';
const stageHost = document.createElement('div'); stageHost.style.position = 'absolute'; stageHost.style.inset = '0';
const controlsHost = document.createElement('div');

content.append(stageHost, controlsWrap); controlsWrap.append(controlsHost);
layout.append(header, sidebar, content); appRoot.append(layout);

for (const s of stories) { const a = document.createElement('a'); a.href = '#' + s.meta.id; a.textContent = s.meta.title; if (s.meta.description) a.title = s.meta.description; storyList.appendChild(a); }
function setActiveLink(id: string) { for (const a of storyList.querySelectorAll('a')) a.classList.toggle('active', (a as HTMLAnchorElement).hash === '#' + id); }

const di = buildPixiBookContainer();

const app = new Application();
const stageContainer = new PixiContainer(); // this is the "story root"
let disposer: null | (() => void) = null;
let uTime = 0;
let controls: Record<string, unknown> = {};
let changeHandlers: Array<() => void> = [];

// --- Centering & scaling state ---
let designW = 0;
let designH = 0;
let userZoom = 1; // manual zoom multiplier

function updateRootTransform() {
  const W = app.renderer.width;
  const H = app.renderer.height;
  // Pivot+position to the visual center so scaling is about the center
  stageContainer.pivot.set(W / 2, H / 2);
  stageContainer.position.set(W / 2, H / 2);

  // If we have a design size (captured when story mounted), scale to contain
  if (designW > 0 && designH > 0) {
    const sx = W / designW;
    const sy = H / designH;
    const contain = Math.min(sx, sy) * userZoom;
    stageContainer.scale.set(contain, contain);
  } else {
    stageContainer.scale.set(userZoom, userZoom);
  }
}

async function mountPixi(element: HTMLElement) {
  await app.init({
    resizeTo: element,
    background: '#111',
    antialias: true,
    resolution: Math.min(window.devicePixelRatio || 1, 2),
    autoDensity: true,
  });
  element.appendChild(app.canvas);
  app.stage.addChild(stageContainer);

  Ticker.shared.add((t) => { uTime += t.deltaMS / 1000; });
  const ro = new ResizeObserver(() => { updateRootTransform(); });
  ro.observe(element);
  updateRootTransform();
}

mountPixi(stageHost);

function renderStory<S extends readonly any[]>(story: PixiStory<S>) {
  if (disposer) { try { disposer(); } catch {} disposer = null; }
  stageContainer.removeChildren();

  // Take a snapshot of the current canvas size as our "design resolution" for contain-scaling
  designW = app.renderer.width;
  designH = app.renderer.height;
  userZoom = 1;
  updateRootTransform();

  controls = {};
  const schema = story.meta.controls as S | undefined;
  if (schema) { for (const c of schema) (controls as any)[c.key] = (c as any).default; }
  changeHandlers = []; const onChange = (fn: () => void) => changeHandlers.push(fn);

  renderControls(controlsHost, schema, controls as any, () => { for (const fn of changeHandlers) fn(); });

  downloadBtn.onclick = async () => { const list = story.meta.assets ?? []; if (list.length === 0) { alert('No assets defined for this story.'); return; } await downloadAllAssets(list); };
  reloadBtn.onclick = () => renderStory(story);
  zoomInBtn.onclick = () => { userZoom *= 1.1; updateRootTransform(); };
  zoomOutBtn.onclick = () => { userZoom /= 1.1; updateRootTransform(); };
  zoomResetBtn.onclick = () => { userZoom = 1; updateRootTransform(); };

  const cleanup = story.create(stageContainer, { app, stage: stageContainer, uTime, controls: controls as any, onChange, di });
  disposer = (typeof cleanup === 'function') ? cleanup : null;

  updateRootTransform(); // ensure centering after story populated
}

function resolveRoute(route: string) {
  const id = route || stories[0]?.meta.id || '';
  const found = stories.find(s => s.meta.id === id);
  if (found) { setActiveLink(found.meta.id); renderStory(found as any); }
  else { pushRoute(stories[0]?.meta.id || ''); }
}
onRouteChange(resolveRoute);
if (!getRoute() && stories[0]) pushRoute(stories[0].meta.id);

if (import.meta && import.meta.hot) {
  type ModuleWithStories = { stories: PixiStory<any>[] };
  import.meta.hot.accept((newModule: ModuleWithStories) => {
    const route = getRoute();
    const all = newModule.stories;
    const next = all.find(s => s.meta.id === route) || all[0];
    renderStory(next as any); setActiveLink(next.meta.id);
  });
}
