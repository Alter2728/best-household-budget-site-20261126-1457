# Pantry & Pocket — Household Budget
[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Alter2728/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Alter2728/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Pantry & Pocket is a household budget site that runs entirely in the
browser: November income and spending at a glance, a safe-to-spend
figure for the rest of the month, budget envelopes, bills, savings
goals, a monthly report and a fair split of shared costs. It works on
desktop and phone, makes no network requests, and keeps figures in
`localStorage` on the device.

## Pages

- **Overview** — income, spending, money left and safe-to-spend per
  day; a category donut; envelopes under pressure; bills still due;
  latest entries and goal progress.
- **Transactions** — add, search, filter and delete every amount in
  and out for the month.
- **Envelopes** — a monthly limit per category, editable in place,
  plus the 50/30/20 guide and sliders to test a different split.
- **Bills** — due dates with paid/unpaid toggles, the unpaid total,
  and a form to add a bill.
- **Goals & debt** — savings targets with top-ups, a new-goal form,
  and a debt payoff calculator.
- **Reports** — six months of income against spending, November
  against October by category, and plain-language takeaways.
- **Household** — the people the budget covers and an income-proportional
  split of shared costs, with a calculator for any shared amount.

The site opens with a fictional Yogyakarta household (Rina and Dimas
Prasetyo, November 2026, 29 entries) so every page is full from the
first visit. The footer can restore that household or download the
entries as CSV.

## Layout

- `app/index.html` — page shell and navigation
- `app/style.css` — the whole look, including the phone layout
- `app/data.js` — categories and the seed household figures
- `app/store.js` — state, persistence and all money arithmetic
- `app/charts.js` — rupiah formatting and hand-drawn SVG charts
- `app/views.js` — one render function per page
- `app/main.js` — hash routing and every control

## Run it

Serve `app/` with any static server, for example `node serve.ts`,
then open http://localhost:8080. Screenshots in `screenshots/` show
the overview, envelopes and report on desktop, plus the overview at
a phone size. To produce the make.fun hand-in:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---
<sub>Entered on [make.fun](https://make.fun/?ref=6e6p7qpw&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
