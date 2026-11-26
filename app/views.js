// Page views. Each function returns the HTML for one hash route; main.js
// drops it into the page and wires the controls through event delegation.

import { CATEGORIES, INCOME_SOURCES, categoryColor, categoryGroup } from './data.js';
import {
  getState, monthName, monthTotals, recentMonths, shiftMonth, transactionsInMonth,
} from './store.js';
import { donutChart, money, moneyShort, monthlyBars, progressBar } from './charts.js';

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function shortDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', timeZone: 'UTC',
  });
}

function pctChange(now, before) {
  if (!before) return now ? 'new' : '—';
  const p = ((now - before) / before) * 100;
  return (p > 0 ? '+' : '') + p.toFixed(0) + '%';
}

function deltaNote(now, before, goodWhenDown) {
  if (!before) return 'no earlier month to compare';
  const p = ((now - before) / before) * 100;
  const cls = (p <= 0) === goodWhenDown ? 'up' : 'down';
  const arrow = p > 0 ? '▲' : p < 0 ? '▼' : '■';
  return `<span class="${cls}">${arrow} ${Math.abs(p).toFixed(0)}%</span> vs last month`;
}

function budgetRows(month, limit) {
  const { byCategory } = monthTotals(month);
  const { budgets } = getState();
  const rows = CATEGORIES.map((c) => {
    const spent = byCategory[c.name] || 0;
    const cap = budgets[c.name] || 0;
    return { name: c.name, spent, cap, pct: cap > 0 ? (spent / cap) * 100 : 0 };
  }).sort((a, b) => b.pct - a.pct);
  return limit ? rows.slice(0, limit) : rows;
}

function budgetBarHtml(row) {
  const over = row.spent > row.cap;
  const note = over
    ? `<div class="bar-note over">${money(row.spent - row.cap)} over the ${money(row.cap)} limit</div>`
    : `<div class="bar-note">${money(row.cap - row.spent)} left of ${money(row.cap)}</div>`;
  return `<div class="bar-row">
    <div class="bar-head"><span>${esc(row.name)}</span><span class="amt">${money(row.spent)}</span></div>
    ${progressBar(row.pct)}${note}
  </div>`;
}

function txRow(t, withActions) {
  const tag = t.kind === 'in'
    ? `<span class="tag income">${esc(t.category)}</span>`
    : `<span class="tag">${esc(t.category)}</span>`;
  const amt = t.kind === 'in'
    ? `<span class="amount-in">+${money(t.amount)}</span>`
    : `<span class="amount-out">−${money(t.amount)}</span>`;
  const actions = withActions
    ? `<td class="row-actions"><button type="button" class="ghost small" data-action="edit-tx" data-id="${t.id}">Edit</button><button type="button" class="danger small" data-action="delete-tx" data-id="${t.id}">Delete</button></td>`
    : '';
  return `<tr><td>${shortDate(t.date)}</td><td>${esc(t.description)}</td><td class="hide-phone">${tag}</td><td class="num">${amt}</td>${actions}</tr>`;
}

// ---- Overview -----------------------------------------------------------

export function overviewView(month) {
  const now = monthTotals(month);
  const prev = monthTotals(shiftMonth(month, -1));
  const savingsRate = now.income > 0 ? (now.left / now.income) * 100 : 0;

  const slices = CATEGORIES
    .map((c) => ({ label: c.name, value: now.byCategory[c.name] || 0, color: c.color }))
    .filter((s) => s.value > 0)
    .sort((a, b) => b.value - a.value);
  const legend = slices.slice(0, 6).map((s) =>
    `<li><span class="dot" style="background:${s.color}"></span>${esc(s.label)}<span class="amt">${money(s.value)}</span></li>`,
  ).join('');

  const recent = transactionsInMonth(month).slice(0, 6).map((t) => txRow(t, false)).join('')
    || '<tr><td colspan="4">No transactions this month yet. Add the first one on the Transactions page.</td></tr>';

  const { goals } = getState();
  const goalHtml = goals.slice(0, 3).map((g) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    return `<div class="bar-row">
      <div class="bar-head"><span>${esc(g.name)}</span><span class="amt">${money(g.saved)} of ${money(g.target)}</span></div>
      ${progressBar(pct)}<div class="bar-note">${pct.toFixed(0)}% saved — ${money(Math.max(g.target - g.saved, 0))} to go</div>
    </div>`;
  }).join('') || '<p>No savings goals yet.</p>';

  return `
  <h1>${monthName(month)} at a glance</h1>
  <p class="lede">The Hartley household budget: what came in, where it went, and how the month is tracking against its limits.</p>

  <div class="grid stats">
    <section class="card stat"><div class="label">Income</div><div class="value">${money(now.income)}</div><div class="note">${deltaNote(now.income, prev.income, false)}</div></section>
    <section class="card stat"><div class="label">Spending</div><div class="value">${money(now.spending)}</div><div class="note">${deltaNote(now.spending, prev.spending, true)}</div></section>
    <section class="card stat highlight"><div class="label">Left to allocate</div><div class="value">${money(now.left)}</div><div class="note">Income minus spending this month</div></section>
    <section class="card stat"><div class="label">Savings rate</div><div class="value">${savingsRate.toFixed(0)}%</div><div class="note">Guide: aim for 20% of income</div></section>
  </div>

  <div class="grid main-side" style="margin-top:1rem">
    <section class="card">
      <h2>Where the money went <a href="#/reports">Full report</a></h2>
      <div class="donut-wrap">${donutChart(slices, now.spending)}<ul class="legend">${legend}</ul></div>
    </section>
    <section class="card">
      <h2>Budgets under pressure <a href="#/budgets">All budgets</a></h2>
      ${budgetRows(month, 4).map(budgetBarHtml).join('')}
    </section>
  </div>

  <div class="grid two" style="margin-top:1rem">
    <section class="card">
      <h2>Latest transactions <a href="#/transactions">All transactions</a></h2>
      <table><thead><tr><th>Date</th><th>Description</th><th class="hide-phone">Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${recent}</tbody></table>
    </section>
    <section class="card">
      <h2>Savings goals <a href="#/goals">Manage goals</a></h2>
      ${goalHtml}
    </section>
  </div>`;
}

// ---- Transactions -------------------------------------------------------

export function categoryOptions(kind, selected) {
  const list = kind === 'in' ? INCOME_SOURCES : CATEGORIES.map((c) => c.name);
  return list.map((n) => `<option value="${esc(n)}"${n === selected ? ' selected' : ''}>${esc(n)}</option>`).join('');
}

export function transactionsView(month, ui) {
  const all = transactionsInMonth(month);
  const q = (ui.search || '').toLowerCase();
  const shown = all.filter((t) => {
    if (ui.kindFilter && t.kind !== ui.kindFilter) return false;
    if (q && !(t.description + ' ' + t.category).toLowerCase().includes(q)) return false;
    return true;
  });
  const rows = shown.map((t) => txRow(t, true)).join('')
    || '<tr><td colspan="5">Nothing matches. Try a different search, or add a transaction above.</td></tr>';

  const editing = ui.editing || null;
  const formTitle = editing ? 'Edit transaction' : 'Add a transaction';
  const kind = editing ? editing.kind : 'out';
  const today = month + '-15';

  return `
  <h1>Transactions</h1>
  <p class="lede">Every amount in and out for ${monthName(month)}. Use the month switcher at the top to browse other months; changes save on this device automatically.</p>

  <section class="card" style="margin-bottom:1rem">
    <h2>${formTitle}</h2>
    <form id="tx-form">
      <input type="hidden" name="id" value="${editing ? editing.id : ''}">
      <div class="fields">
        <label>Date <input type="date" name="date" required value="${editing ? editing.date : today}"></label>
        <label>Description <input type="text" name="description" required maxlength="80" placeholder="e.g. Weekly shop — FreshMart" value="${editing ? esc(editing.description) : ''}"></label>
        <label>Type
          <select name="kind" id="tx-kind">
            <option value="out"${kind === 'out' ? ' selected' : ''}>Money out</option>
            <option value="in"${kind === 'in' ? ' selected' : ''}>Money in</option>
          </select>
        </label>
        <label>Category <select name="category" id="tx-category">${categoryOptions(kind, editing ? editing.category : 'Groceries')}</select></label>
        <label>Amount ($) <input type="number" name="amount" required min="0.01" step="0.01" placeholder="0.00" value="${editing ? editing.amount : ''}"></label>
      </div>
      <div class="form-actions">
        <button type="submit">${editing ? 'Save changes' : 'Add transaction'}</button>
        ${editing ? '<button type="button" class="ghost" data-action="cancel-edit">Cancel</button>' : ''}
      </div>
    </form>
  </section>

  <section class="card">
    <div class="toolbar">
      <label>Search <input type="search" id="tx-search" placeholder="Search descriptions or categories" value="${esc(ui.search || '')}"></label>
      <label>Show
        <select id="tx-kind-filter">
          <option value=""${!ui.kindFilter ? ' selected' : ''}>Everything</option>
          <option value="in"${ui.kindFilter === 'in' ? ' selected' : ''}>Money in</option>
          <option value="out"${ui.kindFilter === 'out' ? ' selected' : ''}>Money out</option>
        </select>
      </label>
    </div>
    <table>
      <thead><tr><th>Date</th><th>Description</th><th class="hide-phone">Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="bar-note">${shown.length} of ${all.length} transactions shown for ${monthName(month)}.</p>
  </section>`;
}

// ---- Budgets ------------------------------------------------------------

export function budgetsView(month) {
  const now = monthTotals(month);
  const rows = budgetRows(month);

  let needs = 0;
  let wants = 0;
  for (const [cat, amt] of Object.entries(now.byCategory)) {
    if (categoryGroup(cat) === 'Needs') needs += amt; else wants += amt;
  }
  const saved = Math.max(now.left, 0);
  const guide = (label, actual, guidePct) => {
    const pct = now.income > 0 ? (actual / now.income) * 100 : 0;
    return `<div class="bar-row">
      <div class="bar-head"><span>${label}</span><span class="amt">${money(actual)} · ${pct.toFixed(0)}% of income (guide ${guidePct}%)</span></div>
      ${progressBar(pct)}
    </div>`;
  };

  const tableRows = rows.map((r) => {
    const over = r.spent > r.cap;
    return `<tr>
      <td><span class="dot" style="display:inline-block;width:.7rem;height:.7rem;border-radius:3px;background:${categoryColor(r.name)};margin-right:.4rem"></span>${esc(r.name)}</td>
      <td class="num">${money(r.spent)}</td>
      <td class="num"><input type="number" min="0" step="1" value="${r.cap}" data-budget-input="${esc(r.name)}" aria-label="Monthly limit for ${esc(r.name)}" style="width:7rem;text-align:right"></td>
      <td class="num">${over ? `<span class="amount-out" style="color:var(--red);font-weight:600">${money(r.spent - r.cap)} over</span>` : money(r.cap - r.spent) + ' left'}</td>
      <td style="min-width:9rem">${progressBar(r.pct)}</td>
    </tr>`;
  }).join('');

  return `
  <h1>Category budgets</h1>
  <p class="lede">A monthly limit for each kind of spending in ${monthName(month)}. Change a limit and press Save limits — the bars and the overview update straight away.</p>

  <div class="grid main-side">
    <section class="card">
      <h2>Limits for ${monthName(month)}</h2>
      <table>
        <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Limit ($)</th><th class="num">Remaining</th><th>Progress</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
      <div class="form-actions"><button type="button" data-action="save-budgets">Save limits</button></div>
    </section>
    <section class="card">
      <h2>The 50/30/20 guide</h2>
      <p class="lede" style="margin-bottom:.6rem">A common rule of thumb: about 50% of income on needs, 30% on wants, 20% saved. Here is how ${monthName(month)} compares.</p>
      ${guide('Needs (housing, food, bills…)', needs, 50)}
      ${guide('Wants (dining, fun, extras)', wants, 30)}
      ${guide('Saved or left over', saved, 20)}
      <p class="notice">Housing alone is ${now.income > 0 ? (((now.byCategory.Housing || 0) / now.income) * 100).toFixed(0) : 0}% of income this month — the single biggest lever in most household budgets.</p>
    </section>
  </div>`;
}

// ---- Savings goals ------------------------------------------------------

export function goalsView(month) {
  const { goals } = getState();
  const now = monthTotals(month);
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = goals.reduce((s, g) => s + g.target, 0);

  const goalHtml = goals.map((g) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    const done = g.saved >= g.target;
    return `<div class="goal">
      <div class="goal-head">
        <span class="goal-name">${esc(g.name)}</span>
        <span class="goal-meta">${money(g.saved)} of ${money(g.target)} · ${pct.toFixed(0)}%</span>
      </div>
      ${g.note ? `<p class="goal-meta" style="margin:.2rem 0">${esc(g.note)}</p>` : ''}
      ${progressBar(pct)}
      <p class="bar-note">${done ? 'Target reached — nicely done.' : money(g.target - g.saved) + ' still to save.'}</p>
      <div class="contribute">
        <input type="number" min="1" step="1" placeholder="Add $" data-goal-amount="${g.id}" aria-label="Amount to add to ${esc(g.name)}">
        <button type="button" class="small" data-action="contribute" data-id="${g.id}">Add to goal</button>
        <button type="button" class="danger small" data-action="delete-goal" data-id="${g.id}">Remove</button>
      </div>
    </div>`;
  }).join('') || '<p>No goals yet — add your first one below.</p>';

  return `
  <h1>Savings goals</h1>
  <p class="lede">Money set aside on purpose. Together the household has saved ${money(totalSaved)} toward ${money(totalTarget)} of goals; ${money(Math.max(now.left, 0))} was left over in ${monthName(month)} to put toward them.</p>

  <div class="grid main-side">
    <section class="card"><h2>Your goals</h2>${goalHtml}</section>
    <section class="card">
      <h2>Add a goal</h2>
      <form id="goal-form">
        <div class="fields" style="grid-template-columns:1fr">
          <label>Goal name <input type="text" name="name" required maxlength="60" placeholder="e.g. New laptop for school"></label>
          <label>Target amount ($) <input type="number" name="target" required min="1" step="1" placeholder="1000"></label>
          <label>Note (optional) <input type="text" name="note" maxlength="120" placeholder="What is it for?"></label>
        </div>
        <div class="form-actions"><button type="submit">Add goal</button></div>
      </form>
      <p class="notice" style="margin-top:1rem">Tip: an emergency fund covering three months of essentials is usually the first goal worth finishing.</p>
    </section>
  </div>`;
}

// ---- Reports ------------------------------------------------------------

export function reportsView(month) {
  const months = recentMonths(6, month).map((k) => {
    const t = monthTotals(k);
    return { label: monthName(k).split(' ')[0].slice(0, 3), income: t.income, spending: t.spending };
  });
  const now = monthTotals(month);
  const prev = monthTotals(shiftMonth(month, -1));
  const savingsRate = now.income > 0 ? (now.left / now.income) * 100 : 0;

  const catRows = CATEGORIES.map((c) => ({
    name: c.name,
    color: c.color,
    now: now.byCategory[c.name] || 0,
    before: prev.byCategory[c.name] || 0,
  })).filter((r) => r.now > 0 || r.before > 0).sort((a, b) => b.now - a.now);

  const tableRows = catRows.map((r) => `<tr>
    <td><span class="dot" style="display:inline-block;width:.7rem;height:.7rem;border-radius:3px;background:${r.color};margin-right:.4rem"></span>${esc(r.name)}</td>
    <td class="num">${money(r.now)}</td>
    <td class="num">${money(r.before)}</td>
    <td class="num">${pctChange(r.now, r.before)}</td>
    <td class="num">${now.spending > 0 ? ((r.now / now.spending) * 100).toFixed(0) + '%' : '—'}</td>
  </tr>`).join('');

  const top = catRows[0];
  const over = budgetRows(month).filter((r) => r.spent > r.cap);
  const insights = [
    top ? `${top.name} is the biggest cost in ${monthName(month)} at ${money(top.now)}, ${now.spending > 0 ? ((top.now / now.spending) * 100).toFixed(0) : 0}% of all spending.` : 'No spending recorded this month.',
    `The household kept ${money(now.left)} of ${money(now.income)} income — a savings rate of ${savingsRate.toFixed(0)}%${savingsRate >= 20 ? ', ahead of the 20% guide.' : ', below the 20% guide.'}`,
    over.length
      ? `${over.length} ${over.length === 1 ? 'category is' : 'categories are'} over budget: ${over.map((r) => r.name).join(', ')}.`
      : 'Every category is within its budget this month.',
    `Spending moved ${pctChange(now.spending, prev.spending)} compared with ${monthName(shiftMonth(month, -1))}, while income moved ${pctChange(now.income, prev.income)}.`,
  ].map((s) => `<li>${esc(s)}</li>`).join('');

  return `
  <h1>Monthly report</h1>
  <p class="lede">How ${monthName(month)} compares with the months before it — the pattern matters more than any single month.</p>

  <section class="card" style="margin-bottom:1rem">
    <h2>Income vs spending, last six months</h2>
    ${monthlyBars(months)}
  </section>

  <div class="grid main-side">
    <section class="card">
      <h2>Spending by category</h2>
      <table>
        <thead><tr><th>Category</th><th class="num">${monthName(month).split(' ')[0]}</th><th class="num">${monthName(shiftMonth(month, -1)).split(' ')[0]}</th><th class="num">Change</th><th class="num">Share</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </section>
    <section class="card">
      <h2>What stands out</h2>
      <ul class="insights">${insights}</ul>
      <p class="notice" style="margin-top:.8rem">Total spent this month: ${money(now.spending)} (${moneyShort(now.spending)}). Small, steady trims in the top two categories usually beat one big cut.</p>
    </section>
  </div>`;
}
