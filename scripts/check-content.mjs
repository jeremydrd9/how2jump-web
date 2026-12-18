// Contrôle qualité des guides, lancé avant chaque build. Un échec bloque la construction.
// Règles : sources dans la liste fermée, promesses interdites, pas de tiret long, longueur et liens internes minimum.
import fs from 'node:fs';
import path from 'node:path';

const ROOTS = ['src/content/guides', 'src/content/guides-fr'];
// Organismes officiels, revues scientifiques et jeux de données publics uniquement.
const SOURCE_DOMAINS = ['pubmed.ncbi.nlm.nih.gov', 'ncbi.nlm.nih.gov', 'doi.org', 'official.nba.com', 'fiba.basketball', 'fivb.com', 'openlab.psu.edu', 'nsca.com', 'acsm.org',
  'bjsm.bmj.com', 'link.springer.com', 'sciencedirect.com', 'journals.lww.com', 'onlinelibrary.wiley.com', 'who.int', 'cdc.gov', 'nhs.uk'];
const BANNED = [/\bguaranteed?\b/i, /\bmiracle\b/i, /\bsecret\b/i, /\bovernight\b/i, /\bclinically proven\b/i, /\binstantly\b/i,
  /\b(add|gain) \d+ inches (in|within) \d+ (days?|weeks?)\b/i, /\banyone can dunk\b/i, /\byou will dunk\b/i,
  /\bgaranti/i, /\bdu jour au lendemain\b/i, /cliniquement prouvé/i, /\btu vas dunker\b/i, /tout le monde peut dunker/i];
const MIN_WORDS = 900, MIN_INTERNAL_LINKS = 3;

const errors = [];
const files = ROOTS.flatMap((ROOT) => (fs.existsSync(ROOT) ? fs.readdirSync(ROOT).filter((f) => f.endsWith('.md')).map((f) => path.join(ROOT, f)) : []));
for (const file of files) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fail = (msg) => errors.push(`${file}: ${msg}`);
  if (!m) { fail('en-tête (frontmatter) manquant'); continue; }
  const [, front, body] = m;
  const text = front + '\n' + body;
  if (/[—–]/.test(text)) fail('tiret long ou demi-cadratin interdit');
  for (const re of BANNED) { const hit = text.match(re); if (hit) fail(`promesse interdite : « ${hit[0]} »`); }
  for (const [, url] of front.matchAll(/^\s*url:\s*"?([^"\s]+)"?\s*$/gm)) {
    const host = new URL(url).hostname.replace(/^www\./, '');
    if (!SOURCE_DOMAINS.some((d) => host === d || host.endsWith('.' + d))) fail(`source hors liste fermée : ${host}`);
  }
  if (/^draft:\s*true\s*$/m.test(front)) continue;
  const words = body.replace(/[#*|>\-\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < MIN_WORDS) fail(`trop court : ${words} mots (minimum ${MIN_WORDS})`);
  const internal = [...body.matchAll(/\]\((\/[^)]*)\)/g)].length;
  if (internal < MIN_INTERNAL_LINKS) fail(`liens internes : ${internal} (minimum ${MIN_INTERNAL_LINKS})`);
  if (!/^summary:\s*\n\s+- /m.test(front)) fail('« In short » manquant (champ summary)');
}
if (errors.length) { console.error('Contrôle qualité : ' + errors.length + ' problème(s)\n' + errors.map((e) => '  ✗ ' + e).join('\n')); process.exit(1); }
console.log('Contrôle qualité : ' + files.length + ' guide(s), rien à signaler.');
