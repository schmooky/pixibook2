import type { ControlArray, ControlValues } from '@pixibook/types';

export function renderControls<S extends ControlArray>(
  container: HTMLElement,
  schema: S | undefined,
  values: ControlValues<S>,
  onChange: () => void
): void {
  container.innerHTML = '';
  if (!schema || schema.length === 0) { container.textContent = 'No controls'; return; }

  for (const c of schema) {
    const row = document.createElement('div');
    row.style.display = 'grid'; row.style.gridTemplateColumns = '1fr 1fr';
    row.style.alignItems = 'center'; row.style.gap = '8px'; row.style.margin = '8px 0';

    const label = document.createElement('label'); label.textContent = c.label ?? c.key; row.appendChild(label);

    if (c.type === 'number') {
      const el = document.createElement('input');
      el.type = 'range'; el.min = String(c.min ?? 0); el.max = String(c.max ?? 100); el.step = String(c.step ?? 1);
      el.value = String((values as any)[c.key] ?? c.default);
      const out = document.createElement('span'); out.textContent = el.value; out.style.textAlign = 'right';
      el.oninput = () => { (values as any)[c.key] = Number(el.value); out.textContent = el.value; onChange(); };
      row.appendChild(el); row.appendChild(out); container.appendChild(row); continue;
    }

    let inputEl: HTMLElement;
    if (c.type === 'boolean') {
      const el = document.createElement('input'); el.type = 'checkbox'; el.checked = Boolean((values as any)[c.key] ?? c.default);
      el.oninput = () => { (values as any)[c.key] = el.checked; onChange(); }; inputEl = el;
    } else if (c.type === 'text') {
      const el = document.createElement('input'); el.type = 'text'; el.value = String((values as any)[c.key] ?? c.default);
      el.oninput = () => { (values as any)[c.key] = el.value; onChange(); }; inputEl = el;
    } else if (c.type === 'select') {
      const el = document.createElement('select');
      for (const opt of c.options) { const o = document.createElement('option'); o.value = opt; o.textContent = opt; if (((values as any)[c.key] ?? c.default) == opt) o.selected = true; el.appendChild(o); }
      el.oninput = () => { (values as any)[c.key] = el.value; onChange(); }; inputEl = el;
    } else {
      const el = document.createElement('input'); el.type = 'color'; el.value = String((values as any)[c.key] ?? c.default);
      el.oninput = () => { (values as any)[c.key] = el.value; onChange(); }; inputEl = el;
    }
    const cell = document.createElement('div'); cell.appendChild(inputEl); row.appendChild(cell); container.appendChild(row);
  }
}
