export type RouteListener = (route: string) => void;
let listeners: RouteListener[] = [];

export function getRoute(): string { return (location.hash.replace(/^#\/?/, '') || '').trim(); }
export function pushRoute(route: string) { if (getRoute() !== route) location.hash = route; }
function handle() { const r = getRoute(); for (const l of listeners) l(r); }
export function onRouteChange(fn: RouteListener) {
  listeners.push(fn);
  addEventListener('hashchange', handle);
  fn(getRoute());
  return () => { listeners = listeners.filter(x => x !== fn); removeEventListener('hashchange', handle); };
}
