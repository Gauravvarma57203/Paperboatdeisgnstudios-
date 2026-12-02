/* Checks all 20 Vimeo links parse and keep their privacy hash.
   Usage:  npm run test:vimeo            (offline checks)
           npm run test:vimeo -- --online (also asks Vimeo oEmbed for each video) */
import { WORKS, FILTERS, countByFilter } from '../src/data/works.js';
import { parseVimeo, getVimeoEmbedUrl, getVimeoPageUrl, getVimeoMeta, formatDuration } from '../src/lib/vimeo.js';

const online = process.argv.includes('--online');
const fails = [];
const fail = (msg) => fails.push(msg);

console.log(`\nVimeo embed URLs (${WORKS.length} works)\n`);
for (const w of WORKS) {
  const v = parseVimeo(w.url);
  const embed = getVimeoEmbedUrl(w.url);
  if (!v || !embed) {
    fail(`#${w.index} ${w.title}: could not parse ${w.url}`);
    console.log(`  ✗ #${w.index}  ${w.title}`);
    continue;
  }
  const urlHasHash = /vimeo\.com\/\d+\/[a-z0-9]+/i.test(w.url);
  if (urlHasHash && !embed.includes(`h=${v.hash}`)) fail(`#${w.index} ${w.title}: privacy hash missing from embed URL`);
  if (!embed.startsWith('https://player.vimeo.com/video/')) fail(`#${w.index}: embed URL has wrong host`);
  console.log(`  ✓ #${w.index}  ${w.title}\n         ${embed}`);
}

/* Parser edge cases */
const cases = [
  ['https://vimeo.com/123456789', { id: '123456789', hash: null }],
  ['https://vimeo.com/123456789/abcdef1234', { id: '123456789', hash: 'abcdef1234' }],
  ['https://vimeo.com/123456789/abcdef1234?share=copy&fl=sv', { id: '123456789', hash: 'abcdef1234' }],
  ['https://player.vimeo.com/video/123456789?h=abcdef1234&badge=0', { id: '123456789', hash: 'abcdef1234' }],
  ['https://www.youtube.com/watch?v=x', null],
  ['', null],
];
for (const [input, expected] of cases) {
  const got = parseVimeo(input);
  if (JSON.stringify(got) !== JSON.stringify(expected)) fail(`parseVimeo(${JSON.stringify(input)}) → ${JSON.stringify(got)}, expected ${JSON.stringify(expected)}`);
}
if (getVimeoPageUrl('https://vimeo.com/1/abc?share=copy') !== 'https://vimeo.com/1/abc') fail('getVimeoPageUrl does not strip tracking params');

/* Data integrity */
const ids = WORKS.map((w) => w.id);
if (new Set(ids).size !== ids.length) fail('duplicate work ids');
if (WORKS.length !== 20) fail(`expected 20 works, got ${WORKS.length}`);
const specIds = WORKS.filter((w) => w.isSpec).map((w) => w.id).join(',');
if (specIds !== '15,16,17,18') fail(`Spec Work should be #15–#18, got ${specIds}`);

const expected = { all: 17, animation: 4, brand: 4, 'ai-films': 3, 'ai-product': 4, showreels: 2 };
const counts = countByFilter();
console.log('\nFilter counts: ' + FILTERS.map((f) => `${f.label} (${counts[f.key]})`).join(' · '));
for (const [k, n] of Object.entries(expected)) if (counts[k] !== n) fail(`filter "${k}" count ${counts[k]}, expected ${n}`);

/* Optional live oEmbed check */
if (online) {
  console.log('\noEmbed check (thumbnail + duration):');
  const results = await Promise.all(WORKS.map(async (w) => [w, await getVimeoMeta(w.url)]));
  let missing = 0;
  for (const [w, m] of results) {
    if (m?.thumbnail) console.log(`  ✓ #${w.index}  ${formatDuration(m.duration).padStart(7)}  ${w.title}`);
    else { missing++; console.log(`  ! #${w.index}  no oEmbed data  ${w.title}  (check Vimeo privacy / embed settings)`); }
  }
  console.log(missing ? `\n${missing} video(s) returned no oEmbed data — cards will show the gradient fallback.` : '\nAll videos returned oEmbed data.');
}

if (fails.length) {
  console.error(`\n✗ ${fails.length} check(s) failed:\n  - ${fails.join('\n  - ')}\n`);
  process.exit(1);
}
console.log('\n✓ All checks passed.\n');
