import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { annuityFv } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.bundles.map(b=>({ ...b, ...annuityFv(b.mo, 20, 7) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['bundle,monthly_usd,cash_20yr,fv_7pct_20yr', ...rows.map(r=>`${r.id},${r.mo},${r.cash},${r.fv.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Zombie Subscription Compound Leak', '',
  `Four forgotten **$15/month subscriptions ($60/mo)** drain **$${rows[2].cash.toLocaleString()}** in cash over 20 years — and **$${rows[2].fv.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,',')}** in foregone 7% compounded wealth. At $120/mo, the 20-year drag crosses **$${(rows[3].fv/1000).toFixed(1)}k**.`, '',
  '## What This Calculation Cannot Say',
  '- Assumes 7% real return without tax drag or inflation adjustment to flat nominal subscription pricing.',
  '- Price creep (+5–8%/yr streaming hikes) makes true multi-decade leaks even larger.', ''
].join('\n'));
console.log('Wrote zombie subscription results');
