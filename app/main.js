// Entry point: hash routing across the seven pages and every control
// on them — forms, filters, envelope saving, bill toggles, goal
// top-ups, the split sliders, the debt and shared-cost calculators,
// plus the footer reset and CSV export. All wiring uses event
// delegation on the page mount, so re-rendering never loses a handler.
import {
  addBill, addEntry, addGoal, currentState, groupTotals, removeEntry,
  restoreSeed, setEnvelope, sortedTransactions, toggleBill, topUpGoal,
} from './store.js';
import { rupiah } from './charts.js';
import {
  billsPage, budgetsPage, goalsPage, householdPage, overviewPage,
  reportsPage, transactionsPage,
} from './views.js';

const mount = document.getElementById('view');
const txUi = { search: '', kind: '' };

const ROUTES = {
  '/': { name: 'overview', render: () => overviewPage() },
  '/transactions': { name: 'transactions', render: () => transactionsPage(txUi) },
  '/budgets': { name: 'budgets', render: () => budgetsPage() },
  '/bills': { name: 'bills', render: () => billsPage() },
  '/goals': { name: 'goals', render: () => goalsPage() },
  '/reports': { name: 'reports', render: () => reportsPage() },
  '/household': { name: 'household', render: () => householdPage() },
};

function activeRoute() {
  const path = location.hash.replace(/^#/, '') || '/';
  return ROUTES[path] || ROUTES['/'];
}

function render() {
  const route = activeRoute();
  mount.innerHTML = route.render();
  for (const link of document.querySelectorAll('[data-nav]')) {
    link.classList.toggle('active', link.dataset.nav === route.name);
  }
  document.title = 'Pantry & Pocket — ' + route.name;
}

window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});

mount.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  const id = button.dataset.id;
  if (action === 'delete-entry') {
    removeEntry(id);
    render();
  } else if (action === 'save-envelopes') {
    for (const input of mount.querySelectorAll('[data-envelope-input]')) {
      setEnvelope(input.dataset.envelopeInput, Number(input.value) || 0);
    }
    render();
  } else if (action === 'toggle-bill') {
    toggleBill(id);
    render();
  } else if (action === 'topup-goal') {
    const input = mount.querySelector('[data-goal-amount="' + id + '"]');
    const amount = Number(input && input.value);
    if (amount > 0) {
      topUpGoal(id, amount);
      render();
    } else if (input) {
      input.focus();
    }
  } else if (action === 'debt-check') {
    const balance = Number(document.getElementById('debt-balance').value) || 0;
    const payment = Number(document.getElementById('debt-payment').value) || 0;
    const result = document.getElementById('debt-result');
    if (balance > 0 && payment > 0) {
      const months = Math.ceil(balance / payment);
      result.textContent = 'At ' + rupiah(payment) + ' a month the ' + rupiah(balance) +
        ' balance clears in ' + months + (months === 1 ? ' month' : ' months') + ', with no interest added.';
    } else {
      result.textContent = 'Enter a balance and a monthly payment above zero.';
    }
  } else if (action === 'split-check') {
    const amount = Number(document.getElementById('split-amount').value) || 0;
    const result = document.getElementById('split-result');
    const totalIncome = 13750000 + 5750000;
    if (amount > 0) {
      result.textContent = 'For ' + rupiah(amount) + ': Rina pays ' +
        rupiah(amount * (13750000 / totalIncome)) + ' and Dimas pays ' +
        rupiah(amount * (5750000 / totalIncome)) + '.';
    } else {
      result.textContent = 'Enter a shared amount above zero.';
    }
  }
});

mount.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'entry-form') {
    const entry = {
      date: String(data.get('date')),
      label: String(data.get('label')).trim(),
      kind: String(data.get('kind')),
      category: String(data.get('category')),
      who: String(data.get('who')),
      amount: Math.round(Number(data.get('amount'))),
    };
    if (!entry.date || !entry.label || !(entry.amount > 0)) return;
    if (entry.kind === 'income') entry.category = 'income';
    addEntry(entry);
    render();
  } else if (form.id === 'bill-form') {
    const bill = {
      label: String(data.get('label')).trim(),
      due: String(data.get('due')),
      amount: Math.round(Number(data.get('amount'))),
    };
    if (!bill.label || !bill.due || !(bill.amount > 0)) return;
    addBill(bill);
    render();
  } else if (form.id === 'goal-form') {
    const goal = {
      label: String(data.get('label')).trim(),
      target: Math.round(Number(data.get('target'))),
      note: String(data.get('note') || '').trim() || 'A household savings goal',
    };
    if (!goal.label || !(goal.target > 0)) return;
    addGoal(goal);
    render();
  }
});

mount.addEventListener('change', (event) => {
  if (event.target.id === 'tx-kind') {
    txUi.kind = event.target.value;
    render();
  }
});

mount.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    txUi.search = event.target.value;
    const position = event.target.selectionStart;
    render();
    const box = document.getElementById('tx-search');
    if (box) {
      box.focus();
      box.setSelectionRange(position, position);
    }
  } else if (event.target.dataset && event.target.dataset.split) {
    const key = event.target.dataset.split;
    const out = mount.querySelector('[data-split-out="' + key + '"]');
    if (out) out.textContent = event.target.value + '%';
    const income = groupTotals().income;
    const values = {};
    for (const slider of mount.querySelectorAll('[data-split]')) {
      values[slider.dataset.split] = Number(slider.value);
    }
    const result = document.getElementById('split-result');
    if (result) {
      result.textContent = 'On November income that split allows ' +
        rupiah(income * (values.needs / 100)) + ' for needs, ' +
        rupiah(income * (values.wants / 100)) + ' for wants and ' +
        rupiah(income * (values.saved / 100)) + ' saved.';
    }
  }
});

document.getElementById('reset-data').addEventListener('click', () => {
  restoreSeed();
  txUi.search = '';
  txUi.kind = '';
  render();
});

document.getElementById('export-csv').addEventListener('click', () => {
  const lines = ['date,label,type,category,who,amount'];
  for (const row of sortedTransactions()) {
    lines.push([row.date, '"' + row.label.replace(/"/g, '""') + '"', row.kind, row.category, row.who || 'Shared', row.amount].join(','));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'pantry-pocket-november-2026.csv';
  anchor.click();
  URL.revokeObjectURL(url);
});

void currentState;
render();
