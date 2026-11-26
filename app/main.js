// Entry point: hash routing between the five pages, the month switcher,
// and every button and form on the site, wired through event delegation.

import {
  addGoal, addTransaction, contributeToGoal, deleteGoal, deleteTransaction,
  findTransaction, getState, latestMonth, monthName, resetToSeed, setBudget,
  shiftMonth, updateTransaction,
} from './store.js';
import {
  budgetsView, categoryOptions, goalsView, overviewView, reportsView, transactionsView,
} from './views.js';

const viewEl = document.getElementById('view');
const monthLabel = document.getElementById('month-label');

let month = latestMonth();
let txUi = { search: '', kindFilter: '', editing: null };

const ROUTES = {
  '/': { name: 'overview', render: () => overviewView(month) },
  '/transactions': { name: 'transactions', render: () => transactionsView(month, txUi) },
  '/budgets': { name: 'budgets', render: () => budgetsView(month) },
  '/goals': { name: 'goals', render: () => goalsView(month) },
  '/reports': { name: 'reports', render: () => reportsView(month) },
};

function currentRoute() {
  const path = location.hash.replace(/^#/, '') || '/';
  return ROUTES[path] || ROUTES['/'];
}

function render() {
  const route = currentRoute();
  viewEl.innerHTML = route.render();
  monthLabel.textContent = monthName(month);
  for (const link of document.querySelectorAll('[data-nav]')) {
    link.classList.toggle('active', link.dataset.nav === route.name);
  }
  document.title = 'NestLedger — ' + monthName(month);
}

window.addEventListener('hashchange', () => {
  txUi.editing = null;
  render();
  viewEl.focus({ preventScroll: true });
  window.scrollTo(0, 0);
});

document.getElementById('month-prev').addEventListener('click', () => {
  month = shiftMonth(month, -1);
  txUi.editing = null;
  render();
});
document.getElementById('month-next').addEventListener('click', () => {
  month = shiftMonth(month, 1);
  txUi.editing = null;
  render();
});

// ---- clicks: edit/delete/save/contribute --------------------------------

viewEl.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (action === 'edit-tx') {
    txUi.editing = findTransaction(id);
    render();
    window.scrollTo(0, 0);
  } else if (action === 'cancel-edit') {
    txUi.editing = null;
    render();
  } else if (action === 'delete-tx') {
    const tx = findTransaction(id);
    if (tx && confirm(`Delete "${tx.description}"?`)) {
      deleteTransaction(id);
      if (txUi.editing && txUi.editing.id === id) txUi.editing = null;
      render();
    }
  } else if (action === 'save-budgets') {
    for (const input of viewEl.querySelectorAll('[data-budget-input]')) {
      const value = Math.max(0, Math.round(Number(input.value) || 0));
      setBudget(input.dataset.budgetInput, value);
    }
    render();
  } else if (action === 'contribute') {
    const input = viewEl.querySelector(`[data-goal-amount="${id}"]`);
    const amount = Number(input && input.value);
    if (amount > 0) {
      contributeToGoal(id, Math.round(amount * 100) / 100);
      render();
    } else if (input) {
      input.focus();
    }
  } else if (action === 'delete-goal') {
    const goal = getState().goals.find((g) => g.id === id);
    if (goal && confirm(`Remove the goal "${goal.name}"?`)) {
      deleteGoal(id);
      render();
    }
  }
});

// ---- forms --------------------------------------------------------------

viewEl.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;

  if (form.id === 'tx-form') {
    const data = new FormData(form);
    const tx = {
      date: String(data.get('date')),
      description: String(data.get('description')).trim(),
      kind: String(data.get('kind')),
      category: String(data.get('category')),
      amount: Math.round(Number(data.get('amount')) * 100) / 100,
    };
    if (!tx.date || !tx.description || !(tx.amount > 0)) return;
    const id = String(data.get('id') || '');
    if (id) updateTransaction(id, tx);
    else addTransaction(tx);
    // Follow the transaction to its month so the result is on screen.
    month = tx.date.slice(0, 7);
    txUi.editing = null;
    render();
  } else if (form.id === 'goal-form') {
    const data = new FormData(form);
    const name = String(data.get('name')).trim();
    const target = Math.round(Number(data.get('target')) * 100) / 100;
    const note = String(data.get('note') || '').trim();
    if (!name || !(target > 0)) return;
    addGoal({ name, target, note });
    render();
  }
});

// Transaction form: category list follows the money-in/out choice.
viewEl.addEventListener('change', (event) => {
  if (event.target.id === 'tx-kind') {
    const select = document.getElementById('tx-category');
    if (select) select.innerHTML = categoryOptions(event.target.value);
  } else if (event.target.id === 'tx-kind-filter') {
    txUi.kindFilter = event.target.value;
    render();
  }
});

// Search filters as you type, keeping focus in the box.
viewEl.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    txUi.search = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const box = document.getElementById('tx-search');
    if (box) {
      box.focus();
      box.setSelectionRange(pos, pos);
    }
  }
});

// ---- footer actions -----------------------------------------------------

document.getElementById('reset-data').addEventListener('click', () => {
  if (confirm('Restore the sample household? Your changes on this device will be replaced.')) {
    resetToSeed();
    month = latestMonth();
    txUi = { search: '', kindFilter: '', editing: null };
    render();
  }
});

document.getElementById('export-csv').addEventListener('click', () => {
  const rows = [['date', 'description', 'type', 'category', 'amount']];
  const sorted = [...getState().transactions].sort((a, b) => (a.date < b.date ? -1 : 1));
  for (const t of sorted) {
    rows.push([t.date, `"${t.description.replace(/"/g, '""')}"`, t.kind === 'in' ? 'income' : 'expense', `"${t.category}"`, t.amount.toFixed(2)]);
  }
  const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nestledger-transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
});

render();
