/* Socle commun des outils : unités, champs + curseurs, lien de partage, mesure d'usage.
   Les mesures sont gardées en pouces : changer d'unité ne modifie jamais la valeur saisie.
   Un lien partagé porte ses valeurs après le #. Elles sont lues puis retirées de l'adresse. */
export type Unit = 'in' | 'cm';
export type Values = Record<string, number | null>;
type Field = { el: HTMLElement; name: string; kind: string; min: number; max: number; ft?: HTMLInputElement; inch: HTMLInputElement; cm: HTMLInputElement; range?: HTMLInputElement; err: HTMLElement };

const round = (x: number, step: number) => Math.round(x / step) * step;
const str = (x: number) => String(Math.round(x * 10) / 10);
const parse = (el?: HTMLInputElement) => { const v = parseFloat((el?.value ?? '').replace(',', '.')); return Number.isFinite(v) ? v : null; };

const DICT: Record<string, string> = JSON.parse(document.getElementById('i18n')?.textContent || '{}');
/** Texte traduit : mêmes clés que côté build (src/lib/i18n.ts). */
export const t = (key: string, v: Record<string, string | number> = {}) => (DICT[key] ?? key).replace(/\{(\w+)\}/g, (m, k) => (k in v ? String(v[k]) : m));
const LANG = document.documentElement.lang || 'en';
export const isFr = () => LANG === 'fr';
export const num = (x: number, d = 1) => x.toLocaleString(LANG, { maximumFractionDigits: d, useGrouping: false });
export function fmtLen(inches: number, unit: Unit): string { return unit === 'cm' ? Math.round(inches * 2.54) + ' ' + t('cm') : num(inches) + ' ' + t('in'); }
export function fmtFeet(inches: number, unit: Unit): string {
  if (unit === 'cm') return Math.round(inches * 2.54) + ' ' + t('cm');
  const v = round(inches, 0.5), f = Math.floor(v / 12);
  return `${f}'${num(v - f * 12)}"`;
}

export function initTool(root: HTMLElement, name: string, render: (v: Values, c: Record<string, string>, unit: Unit) => void) {
  const values: Values = {};
  let unit: Unit = LANG !== 'en' || !/^en/i.test(navigator.language || 'en') ? 'cm' : 'in';
  let used = false;

  const fields: Field[] = [...root.querySelectorAll<HTMLElement>('[data-m]')].map((el) => {
    const i = (k: string) => el.querySelector<HTMLInputElement>(`[data-i="${k}"]`) ?? undefined;
    return { el, name: el.dataset.m!, kind: el.dataset.kind!, min: +el.dataset.min!, max: +el.dataset.max!, ft: i('ft'), inch: i('in')!, cm: i('cm')!, range: i('range'), err: el.querySelector<HTMLElement>('.f-err')! };
  });
  const ok = (f: Field, v: number) => v >= f.min - 0.01 && v <= f.max + 0.01;
  const fmt = (f: Field, v: number) => (f.kind === 'ft' ? fmtFeet(v, unit) : fmtLen(v, unit));

  const params = new URLSearchParams(location.hash.includes('=') ? location.hash.slice(1) : '');
  const q = new URLSearchParams(location.search);
  for (const f of fields) {
    const raw = parseFloat(params.get(f.name) ?? q.get(f.name) ?? f.el.dataset.def ?? '');
    values[f.name] = Number.isFinite(raw) && ok(f, raw) ? raw : null;
  }
  if (params.get('u') === 'cm' || params.get('u') === 'in') unit = params.get('u') as Unit;
  root.querySelectorAll<HTMLElement>('[data-c]').forEach((g) => {
    const want = params.get(g.dataset.c!); if (!want) return;
    if (g instanceof HTMLSelectElement) { if ([...g.options].some((o) => o.value === want)) g.value = want; }
    else g.querySelectorAll<HTMLInputElement>('input').forEach((i) => { if (i.value === want) i.checked = true; });
  });
  if (params.size) {
    history.replaceState(null, '', location.pathname + location.search);
    const more = root.querySelector<HTMLDetailsElement>('details');
    if (more && fields.some((f) => more.contains(f.el) && params.has(f.name))) more.open = true;
  }

  const choices = () => {
    const c: Record<string, string> = {};
    root.querySelectorAll<HTMLElement>('[data-c]').forEach((g) => { c[g.dataset.c!] = g instanceof HTMLSelectElement ? g.value : g.querySelector<HTMLInputElement>('input:checked')?.value ?? ''; });
    return c;
  };
  /** Recopie la valeur dans les champs, sauf celui en cours de saisie. */
  function fill(f: Field, except?: EventTarget | null) {
    const v = values[f.name];
    const set = (el: HTMLInputElement | undefined, t: string) => { if (el && el !== except) el.value = t; };
    if (v === null) { if (!except) { set(f.ft, ''); set(f.inch, ''); set(f.cm, ''); } }
    else {
      if (f.ft) { if (except !== f.ft && except !== f.inch) { const r = round(v, 0.5); f.ft.value = String(Math.floor(r / 12)); f.inch.value = str(r % 12); } }
      else set(f.inch, str(round(v, 0.5)));
      set(f.cm, str(round(v * 2.54, 1)));
    }
    if (f.range) {
      if (f.range !== except) f.range.value = String(v ?? f.min);
      const x = v ?? f.min;
      f.range.style.setProperty('--p', ((x - f.min) / (f.max - f.min)) * 100 + '%');
      f.range.setAttribute('aria-valuetext', v === null ? t('not_set') : fmt(f, v));
    }
  }
  /** Lit le champ. Pendant la frappe, une valeur vide ou hors limites ne change rien ; en quittant le champ, elle est ramenée dans les limites. */
  function read(f: Field, src: EventTarget | null, done = false): boolean {
    let v: number | null;
    if (src === f.range) v = unit === 'cm' ? Math.round(+f.range!.value * 2.54) / 2.54 : round(+f.range!.value, 0.5);
    else if (unit === 'cm') { const c = parse(f.cm); v = c === null ? null : c / 2.54; }
    else if (f.ft) { const a = parse(f.ft), b = parse(f.inch); v = a === null ? null : a * 12 + (b ?? 0); }
    else v = parse(f.inch);
    const required = f.el.dataset.def !== undefined;
    if (v === null) { if (required) return false; values[f.name] = null; return true; }
    if (!ok(f, v)) { if (!done) return false; v = Math.min(f.max, Math.max(f.min, v)); }
    values[f.name] = v; return true;
  }
  const draw = () => render(values, choices(), unit);
  function showUnit() {
    root.querySelectorAll<HTMLElement>('[data-show]').forEach((el) => (el.hidden = el.dataset.show !== unit));
    root.querySelectorAll<HTMLButtonElement>('[data-unit]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.unit === unit)));
  }
  const track = () => { if (used) return; used = true; (window as any).posthog?.capture?.('tool_used', { tool: name, path: location.pathname }); };

  for (const f of fields) {
    f.el.addEventListener('input', (e) => { if (!read(f, e.target)) return; fill(f, e.target); track(); draw(); });
    f.el.addEventListener('change', (e) => { read(f, e.target, true); fill(f); draw(); });
    f.el.addEventListener('focusin', (e) => { const i = e.target; if (i instanceof HTMLInputElement && i.type === 'text') setTimeout(() => i.select(), 0); });
  }
  root.querySelectorAll('[data-c]').forEach((g) => g.addEventListener('change', () => { track(); draw(); }));
  root.querySelectorAll<HTMLButtonElement>('[data-unit]').forEach((b) => b.addEventListener('click', () => {
    unit = b.dataset.unit as Unit; showUnit();
    fields.forEach((f) => { f.el.classList.remove('bad'); f.err.textContent = ''; fill(f); }); draw();
  }));

  /** Adresse avec les mesures, pour partager ou passer à un autre outil. */
  const link = (path = location.pathname, only?: string[]) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(values)) if (v !== null && (!only || only.includes(k))) p.set(k, String(Math.round(v * 100) / 100));
    for (const [k, v] of Object.entries(choices())) if (v && (!only || only.includes(k))) p.set(k, v);
    p.set('u', unit);
    return path + '#' + p.toString();
  };
  root.querySelector<HTMLButtonElement>('[data-copy]')?.addEventListener('click', async (e) => {
    const b = e.currentTarget as HTMLButtonElement, old = b.textContent;
    try { await navigator.clipboard.writeText(location.origin + link()); b.textContent = t('link_copied'); } catch { b.textContent = t('copy_failed'); }
    setTimeout(() => (b.textContent = old), 1800);
  });

  // Lien partagé ouvert alors que la page est déjà affichée
  window.addEventListener('hashchange', () => { if (location.hash.includes('=')) location.reload(); });

  showUnit(); fields.forEach((f) => fill(f)); draw();
  return { link };
}
