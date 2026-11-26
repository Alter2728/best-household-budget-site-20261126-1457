// Household state: transactions, category budgets and savings goals.
// Everything lives in localStorage on this device; the seed household is
// only used the first time the site opens (or after a reset).

import { SEED_BUDGETS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const STORAGE_KEY = 'nestledger-v1';

function seedState() {
  return {
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    budgets: { ...SEED_BUDGETS },
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets && Array.isArray(parsed.goals)) {
        return parsed;
      }
    }
  } catch {
    // Storage unavailable or unreadable: fall through to the seed.
  }
  return seedState();
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private browsing may refuse storage; the site still works in memory.
  }
}

export function getState() {
  return state;
}

export function resetToSeed() {
  state = seedState();
  save();
}

function nextId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
}

// ---- transactions -------------------------------------------------------

export function addTransaction(tx) {
  state.transactions.push({ id: nextId('t'), ...tx });
  save();
}

export function updateTransaction(id, tx) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i >= 0) state.transactions[i] = { id, ...tx };
  save();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function findTransaction(id) {
  return state.transactions.find((t) => t.id === id) || null;
}

// ---- budgets & goals ----------------------------------------------------

export function setBudget(category, limit) {
  state.budgets[category] = limit;
  save();
}

export function addGoal(goal) {
  state.goals.push({ id: nextId('g'), saved: 0, ...goal });
  save();
}

export function contributeToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  save();
}

export function deleteGoal(id) {
  state.goals = state.goals.filter((g) => g.id !== id);
  save();
}

// ---- month helpers & totals ---------------------------------------------

export function monthKey(dateStr) {
  return dateStr.slice(0, 7); // YYYY-MM
}

export function latestMonth() {
  let latest = '2026-11';
  for (const t of state.transactions) {
    const k = monthKey(t.date);
    if (k > latest) latest = k;
  }
  return latest;
}

export function shiftMonth(key, delta) {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return d.toISOString().slice(0, 7);
}

export function monthName(key) {
  const [y, m] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', {
    month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

export function transactionsInMonth(key) {
  return state.transactions
    .filter((t) => monthKey(t.date) === key)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function monthTotals(key) {
  let income = 0;
  let spending = 0;
  const byCategory = {};
  for (const t of state.transactions) {
    if (monthKey(t.date) !== key) continue;
    if (t.kind === 'in') income += t.amount;
    else {
      spending += t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    }
  }
  return { income, spending, left: income - spending, byCategory };
}

export function recentMonths(count, endKey) {
  const keys = [];
  for (let i = count - 1; i >= 0; i--) keys.push(shiftMonth(endKey, -i));
  return keys;
}
