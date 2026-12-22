// Records where airola.co.uk shows up in Brave Search and in Claude's web-search answers.
//   node scripts/track-visibility.mjs         test mode: lists the searches and the cost, sends nothing
//   node scripts/track-visibility.mjs --run   sends them (costs money) and adds rows to docs/seo-data/visibility.csv
// Keys come from the git-ignored .env file: BRAVE_API_KEY and ANTHROPIC_API_KEY. A missing key skips that source.
// Set a monthly spend limit in the Anthropic Console before the first run.
import { execFileSync } from 'node:child_process';
import { appendFile, mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SITE = 'airola.co.uk';
const MAX_BRAVE = 30; // searches per run
const MAX_ANTHROPIC = 10; // web searches per run, across all questions
const SEARCHES_PER_QUESTION = 2;
const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 2000;
// US dollars, checked 22 December 2026 on the two providers' pricing pages. The token prices are the higher ones,
// for prompts over 100,000 tokens, so the estimate errs high.
const PRICE = { brave: 5 / 1000, webSearch: 10 / 1000, inputToken: 0.5 / 1e6, outputToken: 2.5 / 1e6 };
const INPUT_TOKENS_GUESS = 60_000; // per question: search results count as input

const BRAVE_QUERIES = [
  'airola',
  'airola cleaning london',
  'airbnb cleaning london',
  'airbnb cleaning east london',
  'airbnb turnover cleaning london',
  'short let cleaning london',
  'airbnb cleaner cost london',
  'airbnb cleaning service for property managers london',
  ...['stratford', 'canary wharf', 'royal wharf', 'shoreditch', 'bethnal green', 'bow', 'canning town', 'manor park',
    'ilford', 'goodmayes', 'central london', 'clerkenwell', 'bloomsbury', 'covent garden', 'soho', 'fitzrovia',
  ].map(area => `airbnb cleaning ${area}`),
];
const QUESTIONS = [
  'Which companies do Airbnb turnover cleaning in East London?',
  'Who can clean my Airbnb between guests in Shoreditch, London?',
  'How much does an Airbnb turnover clean cost in London?',
  'Can you recommend a short-let cleaner in Canary Wharf that sends photos after each clean?',
  'Which Airbnb cleaning companies cover Soho and Covent Garden in London?',
];
if (BRAVE_QUERIES.length > MAX_BRAVE || QUESTIONS.length * SEARCHES_PER_QUESTION > MAX_ANTHROPIC) {
  throw new Error('Too many searches for one run');
}

const args = process.argv.slice(2);
const unknown = args.filter(a => a !== '--run' && a !== '--dry-run');
if (unknown.length) throw new Error(`Unknown option: ${unknown.join(' ')}`);
const live = args.includes('--run') && !args.includes('--dry-run');

const root = fileURLToPath(new URL('..', import.meta.url));
const git = (...a) => {
  try { return execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; }
};
if (!git('check-ignore', '.env') || git('ls-files', '.env')) throw new Error('.env must be git-ignored and untracked before keys go in it');
try { process.loadEnvFile(fileURLToPath(new URL('../.env', import.meta.url))); } catch { /* no .env: both sources are skipped */ }
const braveKey = process.env.BRAVE_API_KEY;
const anthropicKey = process.env.ANTHROPIC_API_KEY;

const braveCost = BRAVE_QUERIES.length * PRICE.brave;
const anthropicCost = QUESTIONS.length
  * (SEARCHES_PER_QUESTION * PRICE.webSearch + INPUT_TOKENS_GUESS * PRICE.inputToken + MAX_TOKENS * PRICE.outputToken);
console.log(`Brave: ${BRAVE_QUERIES.length} searches, about $${braveCost.toFixed(2)} (key ${braveKey ? 'found' : 'missing'})`);
BRAVE_QUERIES.forEach(q => console.log(`  ${q}`));
console.log(`Claude: ${QUESTIONS.length} questions, up to ${QUESTIONS.length * SEARCHES_PER_QUESTION} web searches, about $${anthropicCost.toFixed(2)} (key ${anthropicKey ? 'found' : 'missing'})`);
QUESTIONS.forEach(q => console.log(`  ${q}`));
console.log(`Estimated total: $${(braveCost + anthropicCost).toFixed(2)}. Set a monthly spend limit in the Anthropic Console before the first run.`);
if (!live) {
  console.log('Test mode: nothing was sent. Add --run to do it for real.');
  process.exit(0);
}

const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };
// Only the status is reported, never the request, so a key can't reach the output.
const getJson = async (url, init) => {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

const askBrave = async q => {
  const params = new URLSearchParams({ q, country: 'GB', search_lang: 'en', ui_lang: 'en-GB', count: '20', result_filter: 'web' });
  const data = await getJson(`https://api.search.brave.com/res/v1/web/search?${params}`, {
    headers: {
      Accept: 'application/json', 'X-Subscription-Token': braveKey,
      'X-Loc-Lat': '51.5074', 'X-Loc-Long': '-0.1278', 'X-Loc-Timezone': 'Europe/London', 'X-Loc-Country': 'GB',
    },
  });
  const urls = (data.web?.results ?? []).map(r => r.url);
  const at = urls.findIndex(u => hostOf(u) === SITE);
  return { found: at >= 0, position: at >= 0 ? at + 1 : '', url: urls[at] ?? '', others: urls };
};

const askClaude = async question => {
  const data = await getJson('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': anthropicKey, 'anthropic-version': '2026-10-21', 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [{ role: 'user', content: question }],
      tools: [{
        type: 'web_search_20250305', name: 'web_search', max_uses: SEARCHES_PER_QUESTION,
        user_location: { type: 'approximate', city: 'London', region: 'England', country: 'GB', timezone: 'Europe/London' },
      }],
    }),
  });
  const text = data.content.filter(b => b.type === 'text');
  const cited = text.flatMap(b => b.citations ?? []).map(c => c.url).filter(Boolean);
  const own = cited.find(u => hostOf(u) === SITE);
  // "found" means named or cited in the answer, not just present in the search results.
  return {
    found: Boolean(own) || /\bairola\b/i.test(text.map(b => b.text).join('')), position: '', url: own ?? '', others: cited,
    note: `${data.stop_reason}; ${data.usage?.server_tool_use?.web_search_requests ?? 0} searches`,
  };
};

const csv = new URL('../docs/seo-data/visibility.csv', import.meta.url);
await mkdir(new URL('.', csv), { recursive: true });
try { await access(csv); } catch { await appendFile(csv, 'date,source,query,found,position,url,top_other_sites,note\n'); }
const cell = v => `"${String(v).replaceAll('"', '""')}"`;
const date = new Date().toISOString().slice(0, 10);

let failures = 0;
const record = async (source, query, ask) => {
  let r;
  try { r = await ask(query); } catch (e) { failures++; r = { found: 'error', position: '', url: '', others: [], note: e.message }; }
  const others = [...new Set(r.others.map(hostOf))].filter(h => h && h !== SITE).slice(0, 5).join(' ');
  await appendFile(csv, `${[date, source, query, r.found, r.position, r.url, others, r.note ?? ''].map(cell).join(',')}\n`);
  console.log(`${source} | ${query} | ${r.found === true ? `found ${r.position}` : r.found === false ? 'not found' : r.note}`);
};
if (braveKey) for (const q of BRAVE_QUERIES) await record('brave', q, askBrave);
if (anthropicKey) for (const q of QUESTIONS) await record('claude', q, askClaude);
console.log(`Saved to docs/seo-data/visibility.csv${failures ? `, ${failures} failed` : ''}`);
if (failures) process.exitCode = 1;
