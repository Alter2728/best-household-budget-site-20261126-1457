// Page renderers: one function per hash route. Each returns the HTML
// for its page from the store's figures; main.js mounts the result and
// wires every control through event delegation. Pages: overview,
// transactions, budget envelopes, bills, goals and debt, reports, and
// the household split.
import { CATEGORIES, HISTORY, HOUSEHOLD, MEMBERS, OCTOBER_BY_CATEGORY } from './data.js';
import {
  categoryById, currentState, envelopeRows, groupTotals, monthTotals,
  sortedTransactions, unpaidTotal, upcomingBills,
} from './store.js';
import { donutChart, escapeHtml, historyBars, meter, rupiah, rupiahShort, shortDate } from './charts.js';

function statCard(label, value, note, highlight) {
  return '<section class="card stat' + (highlight ? ' stat-hero' : '') + '"><div class="stat-label">' +
    label + '</div><div class="stat-value">' + value + '</div><div class="stat-note">' + note + '</div></section>';
}

function envelopeHtml(row) {
  const note = row.remaining < 0
    ? '<div class="row-note over">' + rupiah(-row.remaining) + ' over the ' + rupiah(row.limit) + ' envelope</div>'
    : '<div class="row-note">' + rupiah(row.remaining) + ' left of ' + rupiah(row.limit) + '</div>';
  return '<div class="envelope"><div class="envelope-head"><span><i class="swatch" style="background:' +
    row.color + '"></i>' + escapeHtml(row.label) + '</span><span class="amount">' + rupiah(row.spent) +
    '</span></div>' + meter(row.pct, row.color) + note + '</div>';
}

function transactionRow(row, withDelete) {
  const cat = row.kind === 'income' ? 'Income' : categoryById(row.category).label;
  const amount = row.kind === 'income'
    ? '<span class="amount-in">+' + rupiah(row.amount) + '</span>'
    : '<span class="amount-out">-' + rupiah(row.amount) + '</span>';
  const action = withDelete
    ? '<td class="row-action"><button type="button" class="btn-ghost btn-small" data-action="delete-entry" data-id="' + row.id + '">Delete</button></td>'
    : '';
  return '<tr><td>' + shortDate(row.date) + '</td><td>' + escapeHtml(row.label) + '</td>' +
    '<td class="hide-phone"><span class="tag">' + escapeHtml(cat) + '</span></td>' +
    '<td class="hide-phone">' + escapeHtml(row.who || 'Shared') + '</td>' +
    '<td class="num">' + amount + '</td>' + action + '</tr>';
}

function goalHtml(goal) {
  const pct = goal.target > 0 ? (goal.saved / goal.target) * 100 : 0;
  return '<article class="goal"><div class="goal-head"><h3>' + escapeHtml(goal.label) + '</h3>' +
    '<span class="amount">' + rupiah(goal.saved) + ' of ' + rupiah(goal.target) + '</span></div>' +
    '<p class="row-note">' + escapeHtml(goal.note) + '</p>' + meter(pct, goal.color) +
    '<div class="row-note">' + pct.toFixed(0) + '% saved — ' + rupiah(Math.max(goal.target - goal.saved, 0)) + ' to go</div>' +
    '<div class="goal-topup"><input type="number" min="1000" step="1000" placeholder="Add Rp" data-goal-amount="' +
    goal.id + '" aria-label="Amount to add to ' + escapeHtml(goal.label) + '">' +
    '<button type="button" class="btn-small" data-action="topup-goal" data-id="' + goal.id + '">Add to goal</button></div></article>';
}

export function categoryOptions() {
  return CATEGORIES.map((cat) => '<option value="' + cat.id + '">' + escapeHtml(cat.label) + '</option>').join('');
}

export function overviewPage() {
  const totals = monthTotals();
  const slices = CATEGORIES.map((cat) => ({
    label: cat.label, value: totals.byCategory[cat.id] || 0, color: cat.color,
  })).filter((row) => row.value > 0).sort((a, b) => b.value - a.value);
  const legend = slices.slice(0, 6).map((row) =>
    '<li><i class="swatch" style="background:' + row.color + '"></i>' + escapeHtml(row.label) +
    '<span class="amount">' + rupiah(row.value) + '</span></li>').join('');
  const pressure = envelopeRows().slice(0, 4).map(envelopeHtml).join('');
  const latest = sortedTransactions().slice(0, 6).map((row) => transactionRow(row, false)).join('');
  const dueSoon = upcomingBills().filter((bill) => !bill.paid).map((bill) =>
    '<li><span>' + escapeHtml(bill.label) + ' — due ' + shortDate(bill.due) + '</span><span class="amount">' +
    rupiah(bill.amount) + '</span></li>').join('');
  const goals = currentState().goals.slice(0, 3).map(goalHtml).join('');
  return '<h1>' + HOUSEHOLD.monthLabel + ' at the kitchen table</h1>' +
    '<p class="lede">The ' + escapeHtml(HOUSEHOLD.name) + ' household in ' + escapeHtml(HOUSEHOLD.city) +
    ': what came in, where it went, and what is safe to spend in the last ' + totals.daysLeft + ' days of the month.</p>' +
    '<div class="grid stats">' +
    statCard('Income', rupiah(totals.income), 'Two salaries plus weekend tutoring', false) +
    statCard('Spent so far', rupiah(totals.spent), rupiah(totals.saved) + ' of it moved to savings', false) +
    statCard('Money left', rupiah(totals.left), 'Income minus spending this month', true) +
    statCard('Safe to spend', rupiah(totals.safePerDay) + ' / day', 'For the remaining ' + totals.daysLeft + ' days', false) +
    '</div>' +
    '<div class="grid main-side"><section class="card"><h2>Where the money went <a href="#/reports">Full report</a></h2>' +
    '<div class="donut-wrap">' + donutChart(slices, totals.spent) + '<ul class="legend">' + legend + '</ul></div></section>' +
    '<section class="card"><h2>Envelopes under pressure <a href="#/budgets">All envelopes</a></h2>' + pressure + '</section></div>' +
    '<div class="grid two"><section class="card"><h2>Latest entries <a href="#/transactions">All entries</a></h2>' +
    '<table><thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="hide-phone">Who</th><th class="num">Amount</th></tr></thead><tbody>' +
    latest + '</tbody></table></section>' +
    '<section class="card"><h2>Still to pay <a href="#/bills">Bills page</a></h2><ul class="due-list">' + dueSoon +
    '</ul><p class="notice">Unpaid bills total ' + rupiah(unpaidTotal()) + '. Paying both still leaves ' +
    rupiah(totals.left - unpaidTotal()) + ' unallocated.</p><h2 style="margin-top:1rem">Savings goals <a href="#/goals">Manage goals</a></h2>' +
    goals + '</section></div>';
}

export function transactionsPage(ui) {
  const query = (ui.search || '').toLowerCase();
  const all = sortedTransactions();
  const shown = all.filter((row) => {
    if (ui.kind && row.kind !== ui.kind) return false;
    if (query && !(row.label + ' ' + categoryById(row.category).label + ' ' + (row.who || '')).toLowerCase().includes(query)) return false;
    return true;
  });
  const rows = shown.map((row) => transactionRow(row, true)).join('') ||
    '<tr><td colspan="6">Nothing matches that search. Clear the search or add an entry above.</td></tr>';
  return '<h1>Transactions</h1><p class="lede">Every amount in and out in ' + HOUSEHOLD.monthLabel +
    '. Add an entry and the overview, envelopes and reports update at once; figures stay on this device.</p>' +
    '<section class="card"><h2>Add an entry</h2><form id="entry-form"><div class="fields">' +
    '<label>Date <input type="date" name="date" required value="2026-11-27"></label>' +
    '<label>What was it? <input type="text" name="label" required maxlength="80" placeholder="e.g. Weekly shop — rice and eggs"></label>' +
    '<label>Type <select name="kind"><option value="expense">Money out</option><option value="income">Money in</option></select></label>' +
    '<label>Category <select name="category">' + categoryOptions() + '</select></label>' +
    '<label>Who <select name="who"><option>Shared</option><option>Rina</option><option>Dimas</option></select></label>' +
    '<label>Amount (Rp) <input type="number" name="amount" required min="1" step="1" placeholder="150000"></label>' +
    '</div><div class="form-actions"><button type="submit">Add entry</button></div></form></section>' +
    '<section class="card"><div class="toolbar"><label>Search <input type="search" id="tx-search" placeholder="Search entries" value="' +
    escapeHtml(ui.search || '') + '"></label><label>Show <select id="tx-kind">' +
    '<option value=""' + (!ui.kind ? ' selected' : '') + '>Everything</option>' +
    '<option value="income"' + (ui.kind === 'income' ? ' selected' : '') + '>Money in</option>' +
    '<option value="expense"' + (ui.kind === 'expense' ? ' selected' : '') + '>Money out</option></select></label></div>' +
    '<table><thead><tr><th>Date</th><th>What</th><th class="hide-phone">Category</th><th class="hide-phone">Who</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
    rows + '</tbody></table><p class="row-note">' + shown.length + ' of ' + all.length + ' entries shown.</p></section>';
}

export function budgetsPage() {
  const rows = envelopeRows();
  const groups = groupTotals();
  const table = rows.map((row) =>
    '<tr><td><i class="swatch" style="background:' + row.color + '"></i>' + escapeHtml(row.label) + '</td>' +
    '<td class="num">' + rupiah(row.spent) + '</td>' +
    '<td class="num"><input type="number" min="0" step="10000" value="' + row.limit + '" data-envelope-input="' + row.id +
    '" aria-label="Monthly envelope for ' + escapeHtml(row.label) + '"></td>' +
    '<td class="num">' + (row.remaining < 0 ? '<span class="over">' + rupiah(-row.remaining) + ' over</span>' : rupiah(row.remaining) + ' left') + '</td>' +
    '<td class="meter-cell">' + meter(row.pct, row.color) + '</td></tr>').join('');
  const guideRow = (label, actual, guidePct) => {
    const pct = groups.income > 0 ? (actual / groups.income) * 100 : 0;
    return '<div class="envelope"><div class="envelope-head"><span>' + label + '</span><span class="amount">' +
      rupiah(actual) + ' · ' + pct.toFixed(0) + '% (guide ' + guidePct + '%)</span></div>' + meter(pct) + '</div>';
  };
  return '<h1>Budget envelopes</h1><p class="lede">One monthly envelope per kind of spending. Change a limit, press Save envelopes, ' +
    'and every bar on the site follows the new figure.</p><div class="grid main-side">' +
    '<section class="card"><h2>November envelopes</h2><table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Envelope (Rp)</th><th class="num">Remaining</th><th>Progress</th></tr></thead><tbody>' +
    table + '</tbody></table><div class="form-actions"><button type="button" data-action="save-envelopes">Save envelopes</button></div></section>' +
    '<section class="card"><h2>The 50/30/20 guide</h2><p class="lede">Needs near 50% of income, wants near 30%, saved near 20%. November so far:</p>' +
    guideRow('Needs — housing, food, bills, children', groups.needs, 50) +
    guideRow('Wants — eating out, personal, subscriptions, giving', groups.wants, 30) +
    guideRow('Saved — moved to the emergency fund', groups.saved, 20) +
    '<h2 style="margin-top:1.2rem">Try your own split</h2><p class="row-note">Drag the sliders to test a different target split for next month.</p>' +
    '<label class="slider-row">Needs <input type="range" min="30" max="70" value="50" data-split="needs"><span data-split-out="needs">50%</span></label>' +
    '<label class="slider-row">Wants <input type="range" min="10" max="50" value="30" data-split="wants"><span data-split-out="wants">30%</span></label>' +
    '<label class="slider-row">Saved <input type="range" min="0" max="40" value="20" data-split="saved"><span data-split-out="saved">20%</span></label>' +
    '<p class="notice" id="split-result">On November income that split allows ' + rupiah(groups.income * 0.5) + ' for needs, ' +
    rupiah(groups.income * 0.3) + ' for wants and ' + rupiah(groups.income * 0.2) + ' saved.</p></section></div>';
}

export function billsPage() {
  const rows = upcomingBills().map((bill) =>
    '<tr><td>' + shortDate(bill.due) + '</td><td>' + escapeHtml(bill.label) + '</td><td class="num">' + rupiah(bill.amount) + '</td>' +
    '<td><span class="tag' + (bill.paid ? ' tag-paid' : ' tag-due') + '">' + (bill.paid ? 'Paid' : 'Due') + '</span></td>' +
    '<td class="row-action"><button type="button" class="btn-ghost btn-small" data-action="toggle-bill" data-id="' + bill.id + '">' +
    (bill.paid ? 'Mark unpaid' : 'Mark paid') + '</button></td></tr>').join('');
  return '<h1>Bills &amp; due dates</h1><p class="lede">Fixed costs for November. Mark a bill paid when it leaves the account; ' +
    'the unpaid total below is what still has to come out of the money left.</p>' +
    '<div class="grid stats">' + statCard('Unpaid bills', rupiah(unpaidTotal()), 'Credit card and motorbike insurance', true) +
    statCard('Bills paid', rupiah(upcomingBills().filter((b) => b.paid).reduce((s, b) => s + b.amount, 0)), 'Rent, school, electricity, internet, water', false) +
    statCard('Next due', '28 Nov', 'Credit card statement, ' + rupiah(1275000), false) +
    statCard('Money left after bills', rupiah(monthTotals().left - unpaidTotal()), 'If both unpaid bills are paid this month', false) + '</div>' +
    '<section class="card"><h2>November bills</h2><table><thead><tr><th>Due</th><th>Bill</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead><tbody>' +
    rows + '</tbody></table></section>' +
    '<section class="card"><h2>Add a bill</h2><form id="bill-form"><div class="fields">' +
    '<label>Bill name <input type="text" name="label" required maxlength="60" placeholder="e.g. Phone credit"></label>' +
    '<label>Due date <input type="date" name="due" required value="2026-11-29"></label>' +
    '<label>Amount (Rp) <input type="number" name="amount" required min="1" step="1" placeholder="100000"></label>' +
    '</div><div class="form-actions"><button type="submit">Add bill</button></div></form></section>';
}

export function goalsPage() {
  const goals = currentState().goals;
  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0);
  return '<h1>Savings goals &amp; debt</h1><p class="lede">Money set aside on purpose: ' + rupiah(totalSaved) + ' saved toward ' +
    rupiah(totalTarget) + ' of goals. Add to a goal and its bar moves straight away.</p>' +
    '<div class="grid main-side"><section class="card"><h2>Household goals</h2>' + goals.map(goalHtml).join('') + '</section>' +
    '<section class="card"><h2>Add a goal</h2><form id="goal-form"><div class="fields single">' +
    '<label>Goal name <input type="text" name="label" required maxlength="60" placeholder="e.g. New bicycle for Nadia"></label>' +
    '<label>Target (Rp) <input type="number" name="target" required min="1000" step="1000" placeholder="1500000"></label>' +
    '<label>Note <input type="text" name="note" maxlength="100" placeholder="What is it for?"></label>' +
    '</div><div class="form-actions"><button type="submit">Add goal</button></div></form>' +
    '<h2 style="margin-top:1.4rem">Debt payoff check</h2><p class="row-note">How long to clear a balance at a fixed monthly payment?</p>' +
    '<div class="fields single"><label>Balance (Rp) <input type="number" id="debt-balance" value="1275000" min="1"></label>' +
    '<label>Monthly payment (Rp) <input type="number" id="debt-payment" value="425000" min="1"></label></div>' +
    '<div class="form-actions"><button type="button" data-action="debt-check">Work it out</button></div>' +
    '<p class="notice" id="debt-result">At ' + rupiah(425000) + ' a month the ' + rupiah(1275000) + ' card balance clears in 3 months, with no interest added.</p>' +
    '</section></div>';
}

export function reportsPage() {
  const totals = monthTotals();
  const history = [...HISTORY, { label: 'Nov', income: totals.income, expense: totals.spent }];
  const rows = CATEGORIES.map((cat) => ({
    label: cat.label, color: cat.color,
    now: totals.byCategory[cat.id] || 0, before: OCTOBER_BY_CATEGORY[cat.id] || 0,
  })).filter((row) => row.now > 0 || row.before > 0).sort((a, b) => b.now - a.now);
  const change = (now, before) => {
    if (!before) return 'new';
    const pct = ((now - before) / before) * 100;
    return (pct > 0 ? '+' : '') + pct.toFixed(0) + '%';
  };
  const table = rows.map((row) =>
    '<tr><td><i class="swatch" style="background:' + row.color + '"></i>' + escapeHtml(row.label) + '</td>' +
    '<td class="num">' + rupiah(row.now) + '</td><td class="num">' + rupiah(row.before) + '</td>' +
    '<td class="num">' + change(row.now, row.before) + '</td>' +
    '<td class="num">' + (totals.spent > 0 ? ((row.now / totals.spent) * 100).toFixed(0) + '%' : '—') + '</td></tr>').join('');
  const top = rows[0];
  const insights = [
    top.label + ' is the largest cost in November at ' + rupiah(top.now) + ', ' + ((top.now / totals.spent) * 100).toFixed(0) + '% of all spending.',
    'Groceries came in at ' + rupiah(totals.byCategory.groceries || 0) + ', under October by ' + rupiah((OCTOBER_BY_CATEGORY.groceries || 0) - (totals.byCategory.groceries || 0)) + ' after four weekly shops.',
    'The household moved ' + rupiah(totals.saved) + ' to savings, a savings rate of ' + totals.savingsRate.toFixed(0) + '% of income.',
    'Spending is ' + rupiah(13840000 - totals.spent) + ' lower than October, while income held at ' + rupiah(totals.income) + '.',
  ].map((line) => '<li>' + escapeHtml(line) + '</li>').join('');
  return '<h1>Monthly report</h1><p class="lede">November against the five months before it. The pattern matters more than any single month.</p>' +
    '<section class="card"><h2>Income vs spending, June to November</h2>' + historyBars(history) + '</section>' +
    '<div class="grid main-side"><section class="card"><h2>Category by category</h2>' +
    '<table><thead><tr><th>Category</th><th class="num">November</th><th class="num">October</th><th class="num">Change</th><th class="num">Share</th></tr></thead><tbody>' +
    table + '</tbody></table></section><section class="card"><h2>What stands out</h2><ul class="insights">' + insights +
    '</ul><p class="notice">Total November spending: ' + rupiah(totals.spent) + ' (' + rupiahShort(totals.spent) +
    '). Rent is the fixed anchor; groceries are the flexible lever.</p></section></div>';
}

export function householdPage() {
  const earners = MEMBERS.filter((member) => member.income > 0);
  const totalIncome = earners.reduce((sum, member) => sum + member.income, 0);
  const sharedSpent = sortedTransactions()
    .filter((row) => row.kind === 'expense' && row.who === 'Shared')
    .reduce((sum, row) => sum + row.amount, 0);
  const cards = MEMBERS.map((member) =>
    '<section class="card member"><h3>' + escapeHtml(member.name) + '</h3><p class="row-note">' + escapeHtml(member.role) + '</p>' +
    '<div class="stat-value small">' + (member.income > 0 ? rupiah(member.income) : '—') + '</div>' +
    '<div class="row-note">' + (member.income > 0 ? ((member.income / totalIncome) * 100).toFixed(0) + '% of household income' : 'Covered by the shared budget') + '</div></section>').join('');
  const splitRows = earners.map((member) => {
    const share = member.income / totalIncome;
    return '<tr><td>' + escapeHtml(member.name) + '</td><td class="num">' + (share * 100).toFixed(1) + '%</td>' +
      '<td class="num">' + rupiah(sharedSpent * share) + '</td></tr>';
  }).join('');
  return '<h1>The household</h1><p class="lede">Who the budget covers, and a fair way to split shared costs: in proportion to income, ' +
    'so the larger salary carries the larger share of rent, bills and school costs.</p>' +
    '<div class="grid members">' + cards + '</div>' +
    '<div class="grid main-side"><section class="card"><h2>November shared costs, split by income</h2>' +
    '<p class="row-note">Shared entries in November total ' + rupiah(sharedSpent) + '.</p>' +
    '<table><thead><tr><th>Person</th><th class="num">Income share</th><th class="num">Share of shared costs</th></tr></thead><tbody>' +
    splitRows + '</tbody></table></section>' +
    '<section class="card"><h2>Split a shared cost</h2><p class="row-note">Enter any shared amount — a repair, a trip, a big shop — and see each share.</p>' +
    '<div class="fields single"><label>Shared amount (Rp) <input type="number" id="split-amount" value="900000" min="1"></label></div>' +
    '<div class="form-actions"><button type="button" data-action="split-check">Split it</button></div>' +
    '<p class="notice" id="split-result">For ' + rupiah(900000) + ': Rina pays ' + rupiah(900000 * (13750000 / totalIncome)) +
    ' and Dimas pays ' + rupiah(900000 * (5750000 / totalIncome)) + '.</p></section></div>';
}
