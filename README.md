# Zombie Subscription Compound Leak

**Question:** How much future wealth do 4 forgotten $15/month subscriptions silently burn over 20 years?

> Future-value annuity FV = m·[((1 + r/12)^(12t) − 1)/(r/12)] comparing nominal cash leak vs. compounded 7% real opportunity cost.

Part of the open-calculation Tier 3 series (`#362`, `Strange money & economic traps`). Parent scaffold: `FinanceAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/subscription-zombie-leak-compound-tax/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Assumes constant monthly price and steady compound return with zero taxes.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
