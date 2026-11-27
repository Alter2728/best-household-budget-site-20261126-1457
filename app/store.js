// Household state and arithmetic. Figures live in localStorage on this
// device only; the seed household loads on the first visit and after a
// reset. Totals, envelopes and the 50/30/20 split are derived here so
// every page reads the same numbers.
import { CATEGORIES, HOUSEHOLD, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const KEY = 'pantry-pocket-v1';

function freshState() {
  return {
    transactions: SEED_TRANSACTIONS.map((row) => ({ ...row })),
    bills: SEED_BILLS.map((row) => ({ ...row })),
    goals: SEED_GOALS.map((row) => ({ ...row })),
    budgets: Object.fromEntries(CATEGORIES.map((cat) => [cat.id, cat.budget])),
  };
}

function readState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && Array.isArray(parsed.bills) && Array.isArray(parsed.goals) && parsed.budgets) {
        return parsed;
      }
    }
  } catch (err) {
    void err;
  }
  return freshState();
}

let state = readState();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    void err;
  }
}

export function currentState() {
  return state;
}

export function restoreSeed() {
  state = freshState();
  persist();
}

function makeId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 9000 + 1000).toString(36);
}

export function addEntry(entry) {
  state.transactions.push({ id: makeId('x'), ...entry });
  persist();
}

export function removeEntry(id) {
  state.transactions = state.transactions.filter((row) => row.id !== id);
  persist();
}

export function setEnvelope(categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount));
  persist();
}

export function toggleBill(id) {
  const bill = state.bills.find((row) => row.id === id);
  if (bill) bill.paid = !bill.paid;
  persist();
}

export function addBill(bill) {
  state.bills.push({ id: makeId('b'), paid: false, ...bill });
  persist();
}

export function topUpGoal(id, amount) {
  const goal = state.goals.find((row) => row.id === id);
  if (goal) goal.saved = Math.min(goal.target, goal.saved + Math.round(amount));
  persist();
}

export function addGoal(goal) {
  state.goals.push({ id: makeId('g'), saved: 0, color: '#7c5cbf', ...goal });
  persist();
}

export function categoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || { id, label: id, group: 'wants', color: '#8a7a5b', budget: 0 };
}

export function monthTotals() {
  let income = 0;
  let spent = 0;
  const byCategory = {};
  for (const row of state.transactions) {
    if (!row.date.startsWith(HOUSEHOLD.monthKey)) continue;
    if (row.kind === 'income') income += row.amount;
    else {
      spent += row.amount;
      byCategory[row.category] = (byCategory[row.category] || 0) + row.amount;
    }
  }
  const left = income - spent;
  const daysLeft = Math.max(1, HOUSEHOLD.daysInMonth - HOUSEHOLD.todayDay + 1);
  const saved = byCategory.savings || 0;
  return {
    income,
    spent,
    left,
    byCategory,
    saved,
    savingsRate: income > 0 ? (saved / income) * 100 : 0,
    safePerDay: Math.max(0, Math.floor(left / daysLeft)),
    daysLeft,
  };
}

export function envelopeRows() {
  const totals = monthTotals();
  return CATEGORIES.map((cat) => {
    const spent = totals.byCategory[cat.id] || 0;
    const limit = state.budgets[cat.id] || 0;
    return {
      ...cat,
      spent,
      limit,
      remaining: limit - spent,
      pct: limit > 0 ? (spent / limit) * 100 : 0,
    };
  }).sort((a, b) => b.pct - a.pct);
}

export function groupTotals() {
  const totals = monthTotals();
  const groups = { needs: 0, wants: 0, saved: 0 };
  for (const cat of CATEGORIES) {
    groups[cat.group] += totals.byCategory[cat.id] || 0;
  }
  return { ...groups, income: totals.income, left: totals.left };
}

export function sortedTransactions() {
  return [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function upcomingBills() {
  return [...state.bills].sort((a, b) => (a.due < b.due ? -1 : 1));
}

export function unpaidTotal() {
  return state.bills.filter((bill) => !bill.paid).reduce((sum, bill) => sum + bill.amount, 0);
}
