import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { OTHER_LANGS, TOOL_KEYS, homeUrl, toolUrl } from '../lib/lang';
import { SITE } from '../consts';
import { frDunkUrl, frDunkUrlF, frReachUrl, frSpanUrl } from '../lib/fr';
import { FIRST_BATCH, HEIGHTS, HEIGHTS_BODY, HEIGHTS_F, PUBLISHED, UPDATED, heightUrl, heightUrlF, reachUrl, spanUrl } from '../lib/dunk';

/** Dernière refonte des outils. */
const TOOLS_DATE = '2026-12-18';
/** Mise en ligne des guides et pages par taille en français. */
const FR_DATE = '2026-12-18';

export const GET: APIRoute = async () => {
  const guides = (await getCollection('guides')).filter((g) => !g.data.draft);
  const guidesFr = (await getCollection('guidesFr')).filter((g) => !g.data.draft);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const last = guides.map((g) => iso(g.data.updated)).sort().pop() ?? PUBLISHED;
  const urls: [string, string, number][] = [
    ['/', UPDATED, 1.0], ['/tools/dunk-calculator/', TOOLS_DATE, 0.9], ['/tools/vertical-jump-calculator/', TOOLS_DATE, 0.9], ['/dunk/', UPDATED, 0.9], ['/standing-reach/', TOOLS_DATE, 0.8], ['/wingspan/', TOOLS_DATE, 0.8],
    ...OTHER_LANGS.flatMap((l) => [homeUrl(l), ...TOOL_KEYS.map((k) => toolUrl(l, k))].map((u) => [u, TOOLS_DATE, 0.7] as [string, string, number])),
    ['/guides/', last, 0.8], ['/tools/', last, 0.8], ['/methodology/', UPDATED, 0.4], ['/about/', UPDATED, 0.3], ['/privacy/', PUBLISHED, 0.2], ['/terms/', PUBLISHED, 0.2],
    ...HEIGHTS.map((h) => [heightUrl(h), UPDATED, FIRST_BATCH.includes(h) ? 0.7 : 0.6] as [string, string, number]),
    ...HEIGHTS_F.map((h) => [heightUrlF(h), UPDATED, 0.6] as [string, string, number]),
    ...HEIGHTS_BODY.map((h) => [reachUrl(h), UPDATED, 0.6] as [string, string, number]),
    ...HEIGHTS_BODY.map((h) => [spanUrl(h), UPDATED, 0.5] as [string, string, number]),
    ...guides.map((g) => [`/guides/${g.id}/`, iso(g.data.updated), 0.7] as [string, string, number]),
    ['/fr/guides/', FR_DATE, 0.7], ['/fr/dunk/', FR_DATE, 0.7],
    ...guidesFr.map((g) => [`/fr/guides/${g.id}/`, FR_DATE, 0.6] as [string, string, number]),
    ...HEIGHTS.map((h) => [frDunkUrl(h), FR_DATE, 0.5] as [string, string, number]),
    ...HEIGHTS_F.map((h) => [frDunkUrlF(h), FR_DATE, 0.5] as [string, string, number]),
    ...HEIGHTS_BODY.map((h) => [frReachUrl(h), FR_DATE, 0.5] as [string, string, number]),
    ...HEIGHTS_BODY.map((h) => [frSpanUrl(h), FR_DATE, 0.5] as [string, string, number]),
  ];
  const body = urls.map(([loc, lastmod, p]) => `  <url>\n    <loc>${SITE + loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${p.toFixed(1)}</priority>\n  </url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
