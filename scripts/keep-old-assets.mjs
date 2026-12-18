/* Après le build : recopie dans dist/ les scripts que les pages EN LIGNE utilisent encore.
   Les pages restent 10 minutes en cache : sans ça, une page en cache appelle un script supprimé par la nouvelle mise en ligne et l'outil reste vide.
   Sans réseau, on ne fait rien : le build ne doit jamais échouer ici. */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
const SITE = 'https://how2jump.com', PAGES = ['/tools/dunk-calculator/', '/tools/vertical-jump-calculator/', '/standing-reach/', '/wingspan/', '/dunk/5-10/'];
const get = async (u) => { const r = await fetch(u, { signal: AbortSignal.timeout(8000) }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.text(); };
const seen = new Set();
async function keep(name) {
  if (seen.has(name) || !/^[\w.-]+\.js$/.test(name)) return; seen.add(name);
  const src = await get(`${SITE}/_astro/${name}`);
  if (!existsSync(`dist/_astro/${name}`)) { writeFileSync(`dist/_astro/${name}`, src); console.log('kept old script', name); }
  for (const m of src.matchAll(/["']\.\/([\w.-]+\.js)["']/g)) await keep(m[1]);
}
try {
  mkdirSync('dist/_astro', { recursive: true });
  for (const p of PAGES) for (const m of (await get(SITE + p)).matchAll(/\/_astro\/([\w.-]+\.js)/g)) await keep(m[1]);
} catch (e) { console.warn('keep-old-assets skipped:', e.message); }
