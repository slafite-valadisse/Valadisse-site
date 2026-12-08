#!/usr/bin/env node
// Keeps the site honest. Zero dependencies: `node scripts/check-claims.mjs`.
// The rules live in CLAUDE.md ("Claims"); this enforces the mechanical ones.
//
//  1. A claim removed from the site must not come back.
//  2. One status vocabulary: "Coming soon". "Rolling out" is retired.
//  3. Status wording appears only inside a pill, never in prose.
//  4. A pill is always the last pill in its row and sits at the end of its
//     block: the only content of its own <p>, or the last child of a pill row.
//     Never mid-paragraph, never in a title.
//  5. A sentence describing a coming-soon feature is in the future tense.
//  6. The pill count matches the CLAUDE.md table (change only together).
//  8. No em dashes in visible site copy (HTML comments do not count).
//  9. Committed blog and site-page output equals a fresh rebuild (build-blog.mjs --check).
// 10. The canonical definition appears verbatim on Home and Services.
//  7. Audience claims: no audio, podcast, app-first, newsletter-led or
//     "all qualify" statements in visible copy until the tooling exists.
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CANONICAL_DEFINITION } from './build-pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
// site-src/index.html is the source for Home, Services, How It Works and Contact;
// the served pages are generated from it (scripts/build-pages.mjs).
const FILES = ['site-src/index.html', 'blog/index.html', 'scripts/build-blog.mjs', 'scripts/build-pages.mjs'];
const PAGES = ['site-src/index.html', 'blog/index.html'];

// Only the Pro card's weekly market brief since 2026-12-04 (pill until the first
// approved brief is out, same as the app). Publisher-Controlled Curation was dropped.
const EXPECTED_COMING_SOON = 1;

// Coming-soon features: any sentence mentioning one must contain "will".
// Scheduled monitoring, change alerts and the report-based scores shipped in the
// app (PR 17, PR 27), so they are no longer listed here.
const FUTURE_TENSE_PHRASES = [
  'plain-English digest', 'curated deal packages', 'Deal packages', 'learn your stack', 'buying trends', 'market brief',
];

const BANNED = [
  'AI-native', 'AI-assisted', 'AI agents', 'agents scan', 'AI infrastructure',
  'engines', 'Swap:', 'Learn</h3>', 'more accurate the longer', 'predictions and recommendations',
  'Priority support', 'around the clock', 'continuous', 'structured intake',
  'only practice', 'display-first practice', 'Advisory add-on', 'on top of whichever tier',
  'not standalone retainers', 'Available standalone', 'same monitoring that keeps the platform',
  'sees across every exchange', 'ad ops function', 'faster than enterprise vendors',
  'rolling out', 'rolls out', 'rolled out',
  // Unbuilt (anomaly detection) and consultancy or money-first framing (2026-11-25 message map).
  'anomaly', 'anomalies', 'same-day detection', 'boutique', 'playbook', 'consultancies', 'leaving on the table',
  'we optimize', 'far larger than this one', 'small number of publishers', 'native optimizer',
  'ranked fix list', 'what to fix first', '[Name]',
  'revenue range on every finding', 'revenue range to your results', 'annualised figure',
  'how much premium demand', 'revenue-impact ranges', 'every gap named',
  // One conditional revenue range per scan, never per finding or gap.
  'range per finding', 'range for each finding', 'range against each gap', 'range per gap',
  // Audience: no revenue floor or band anywhere (decision 2026-11-10); no "any publisher".
  '$250K', '$500K', '$1M+', 'secondary pool', '</strong> Any publisher', 'Subscribe to Pro', 'Upgrade to Pro',
  // Scope: ads.txt and uploaded ad server reports. No format or device claims.
  'across ad formats and devices', 'multiple formats', 'Full-stack fluency', 'integrated strategy',
  'Google Ad Manager', '(GAM)',
  // No "founding" wording and no onboarding session (Stephan, 2026-11-25). Pro's button is "Start Pro".
  'Apply for Founding Access', 'Founding Cohort', 'Founding cohort', 'founding cohort', 'Founding Access',
  'onboarding session', 'Onboarding session', 'Strategic onboarding', 'Apply Now',
];

// Wording that must stay exactly as decided. Checked against visible text, so a
// silent edit fails the build. Change these only together with CLAUDE.md.
const REQUIRED = [
  ['services/index.html', 'Who this is for: Publishers running programmatic inventory declared in an ads.txt file. Engagements are scoped individually.'],
  ['index.html', 'See how your ad inventory really sells, and what holds it back.'],
  ['index.html', CANONICAL_DEFINITION],
  ['services/index.html', CANONICAL_DEFINITION],
];

// Visible-copy only (CSS class names do not count). Audio, podcast and app-first
// publishers are not claimed until the tooling for them exists; community-driven
// publishers are the primary audience.
const PROSE_BANNED = [
  [/\baudio\b/i, 'audio'], [/\bpodcasts?\b/i, 'podcast'], [/\bapp-first\b/i, 'app-first'],
  [/\bnewsletter-led\b/i, 'newsletter-led'], [/\bDAI\b/, 'DAI'], [/\bstreaming\b/i, 'streaming'],
  [/\bUS-based\b/i, 'US-based'],   [/\ball qualify\b/i, 'all qualify'], [/\bany distribution model\b/i, 'any distribution model'],
];

const PILL = /<span class="meta-pill status-pill[^"]*"[^>]*>(.*?)<\/span>/gs;
let failed = 0;
const fail = (msg) => { console.error(msg); failed++; };
const snippet = (t, i) => t.slice(Math.max(0, i - 60), i + 60).replace(/\s+/g, ' ');

for (const file of FILES) {
  const text = await readFile(join(ROOT, file), 'utf8');
  for (const phrase of BANNED) {
    if (text.toLowerCase().includes(phrase.toLowerCase())) {
      fail(`${file}: removed or retired wording is back: "${phrase}"`);
    }
  }
}

// Visible copy, on every page: no em dashes (HTML comments are not copy).
const EM_DASH_FILES = ['site-src/index.html', 'index.html', 'services/index.html', 'contact/index.html', 'privacy.html', 'terms.html', 'intake.html', 'blog/index.html', 'blog/buying-agents-will-soon-read-your-ad-products-first/index.html'];
let emDashes = 0;
for (const file of EM_DASH_FILES) {
  const visible = (await readFile(join(ROOT, file), 'utf8')).replace(/<!--[\s\S]*?-->/g, '');
  const n = (visible.match(/—|&mdash;|–|&ndash;/g) ?? []).length;
  if (n) fail(`${file}: ${n} em or en dash(es) in visible copy or metadata`);
  emDashes += n;
}

let pills = 0;
for (const file of PAGES) {
  const text = await readFile(join(ROOT, file), 'utf8');

  for (const m of text.matchAll(PILL)) {
    pills++;
    if (m[1].trim() !== 'Coming soon') fail(`${file}: pill label must be "Coming soon", found "${m[1].trim()}"`);

    const before = text.slice(0, m.index).replace(/\s+$/, '');
    const after = text.slice(m.index + m[0].length).replace(/^\s+/, '');
    const soleInP = /<p[^>]*>$/.test(before);
    let lastInRow = false;
    // A pill row on Services cards: <span class="pills">...</span>
    const row = before.lastIndexOf('<span class="pills"');
    if (before.endsWith('</span>') && row >= 0 && !before.slice(row).includes('</span></span>') && /^<\/span>/.test(after)) lastInRow = true;
    if (!lastInRow && before.endsWith('</span>')) {
      const open = before.lastIndexOf('<div');
      const close = before.lastIndexOf('</div>');
      lastInRow = open > close && /flex-wrap/.test(before.slice(open, before.indexOf('>', open)));
    }
    if (!soleInP && !lastInRow) fail(`${file}: pill is not alone in its block or last in its row: "...${snippet(text, m.index)}..."`);
    if (!/^<\/(p|div)>/.test(after) && !(lastInRow && /^<\/span>/.test(after))) fail(`${file}: pill is not the last thing in its block: "...${snippet(text, m.index)}..."`);
  }

  const prose = text
    .replace(PILL, ' ')
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ');
  for (const m of prose.matchAll(/rolling out|coming soon/gi)) {
    fail(`${file}: status wording outside a pill: "...${snippet(prose, m.index)}..."`);
  }
  for (const [re, name] of PROSE_BANNED) {
    const hit = re.exec(prose);
    if (hit) fail(`${file}: audience claim not allowed yet ("${name}"): "...${snippet(prose, hit.index)}..."`);
  }
  for (const sentence of prose.split(/(?<=[.!?])\s+/)) {
    for (const phrase of FUTURE_TENSE_PHRASES) {
      if (sentence.toLowerCase().includes(phrase.toLowerCase()) && !/\bwill\b/i.test(sentence)) {
        fail(`${file}: coming-soon feature not in future tense: "${sentence.slice(0, 120)}"`);
      }
    }
  }
}
for (const [file, phrase] of REQUIRED) {
  const visible = (await readFile(join(ROOT, file), 'utf8'))
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&rsquo;/g, '\u2019').replace(/\s+/g, ' ');
  if (!visible.includes(phrase)) fail(`${file}: pinned wording changed or missing: "${phrase}"`);
}
if (pills !== EXPECTED_COMING_SOON) fail(`expected ${EXPECTED_COMING_SOON} "Coming soon" pills, found ${pills}`);

// The committed blog and site pages must equal a fresh rebuild (generator, nav, CSS
// and footer all come from scripts/build-blog.mjs, scripts/build-pages.mjs and
// site-src/index.html). Run the rebuild after editing any of them.
{
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts', 'build-blog.mjs'), '--check'], { encoding: 'utf8' });
  if (r.status !== 0) fail(`blog output differs from a rebuild: ${(r.stderr || r.stdout).trim()}`);
}

if (failed) process.exit(1);
console.log(`claims check passed (${pills} Coming soon pills, ${BANNED.length} banned phrases, ${FUTURE_TENSE_PHRASES.length} future-tense phrases)`);
