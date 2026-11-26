# NestLedger — Household Budget
[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Alter2728/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Alter2728/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

A household budget site that runs entirely in the browser: income and
spending at a glance, a full transaction ledger, per-category monthly
budgets with a 50/30/20 comparison, savings goals, and a monthly report
with charts. It works on desktop and phone, needs no network, and keeps
the household's figures in `localStorage` on the device.

## Pages

- **Overview** — the month's income, spending, money left to allocate and
  savings rate; a spending donut; the budgets under most pressure; latest
  transactions and goal progress.
- **Transactions** — add, edit, delete and search every amount in and out.
- **Budgets** — a monthly limit per category, editable in place, plus the
  needs/wants/saved split against the 50/30/20 guide.
- **Savings goals** — targets with progress bars; add money to a goal or
  create new ones.
- **Reports** — six months of income vs spending, category changes against
  last month, and plain-language takeaways.

The site opens with a sample household (three months of realistic figures)
so every page is full from the first visit. The footer can restore that
sample or download all transactions as CSV.

## Layout

- `app/index.html` — page shell and navigation
- `app/style.css` — the whole look, including the phone layout
- `app/data.js` — categories and the sample household
- `app/store.js` — state, `localStorage` persistence and month totals
- `app/charts.js` — hand-drawn SVG donut and bar charts
- `app/views.js` — one render function per page
- `app/main.js` — hash routing and all controls

## Run it

Serve `app/` with any static server, for example `node serve.ts`, then
open http://localhost:8080. To produce the make.fun hand-in bundle:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---
<sub>Entered on [make.fun](https://make.fun/?ref=6e6p7qpw&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
