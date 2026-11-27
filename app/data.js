// Pantry & Pocket seed figures: one fictional household in Yogyakarta,
// November 2026. Every total on the site is computed from these rows, so
// the dashboard, envelopes and reports always agree with each other.
export const HOUSEHOLD = {
  name: 'Rina & Dimas Prasetyo',
  city: 'Yogyakarta',
  monthLabel: 'November 2026',
  monthKey: '2026-11',
  daysInMonth: 30,
  todayDay: 27,
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', group: 'needs', color: '#7c5cbf', budget: 3600000 },
  { id: 'groceries', label: 'Groceries', group: 'needs', color: '#2e9e6b', budget: 2600000 },
  { id: 'utilities', label: 'Utilities', group: 'needs', color: '#3a8fd9', budget: 950000 },
  { id: 'transport', label: 'Transport', group: 'needs', color: '#e08a2e', budget: 700000 },
  { id: 'children', label: 'Children', group: 'needs', color: '#d95f8e', budget: 1200000 },
  { id: 'health', label: 'Health', group: 'needs', color: '#4db6ac', budget: 500000 },
  { id: 'household', label: 'Household', group: 'needs', color: '#8a7a5b', budget: 500000 },
  { id: 'eating', label: 'Eating out', group: 'wants', color: '#e05b4d', budget: 600000 },
  { id: 'personal', label: 'Personal', group: 'wants', color: '#b06ab3', budget: 600000 },
  { id: 'subscriptions', label: 'Subscriptions', group: 'wants', color: '#5b7fe0', budget: 200000 },
  { id: 'giving', label: 'Giving', group: 'wants', color: '#c9a227', budget: 250000 },
  { id: 'savings', label: 'Savings', group: 'saved', color: '#1f7a4d', budget: 2500000 },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', kind: 'income', category: 'income', label: 'Rina salary — school payroll', amount: 12500000, who: 'Rina' },
  { id: 't02', date: '2026-11-01', kind: 'expense', category: 'housing', label: 'House rent, November', amount: 3500000, who: 'Shared' },
  { id: 't03', date: '2026-11-02', kind: 'expense', category: 'groceries', label: 'Weekly shop — rice, eggs, vegetables', amount: 685000, who: 'Rina' },
  { id: 't04', date: '2026-11-03', kind: 'expense', category: 'children', label: 'Nadia school fees', amount: 850000, who: 'Shared' },
  { id: 't05', date: '2026-11-04', kind: 'expense', category: 'transport', label: 'Motorbike fuel, full tank', amount: 350000, who: 'Dimas' },
  { id: 't06', date: '2026-11-05', kind: 'income', category: 'income', label: 'Dimas salary — workshop', amount: 5750000, who: 'Dimas' },
  { id: 't07', date: '2026-11-06', kind: 'expense', category: 'groceries', label: 'Market run — chicken, tofu, fruit', amount: 542000, who: 'Rina' },
  { id: 't08', date: '2026-11-07', kind: 'expense', category: 'eating', label: 'Family lunch after swimming', amount: 185000, who: 'Shared' },
  { id: 't09', date: '2026-11-08', kind: 'expense', category: 'household', label: 'Cleaning supplies and detergent', amount: 324000, who: 'Rina' },
  { id: 't10', date: '2026-11-09', kind: 'expense', category: 'groceries', label: 'Weekly shop — milk, bread, spices', amount: 718000, who: 'Rina' },
  { id: 't11', date: '2026-11-10', kind: 'expense', category: 'personal', label: 'Work shoes for Dimas', amount: 389000, who: 'Dimas' },
  { id: 't12', date: '2026-11-11', kind: 'expense', category: 'health', label: 'Pharmacy — vitamins and plasters', amount: 164000, who: 'Rina' },
  { id: 't13', date: '2026-11-12', kind: 'expense', category: 'utilities', label: 'Electricity token and bill', amount: 412000, who: 'Shared' },
  { id: 't14', date: '2026-11-13', kind: 'expense', category: 'transport', label: 'Ride to clinic and back', amount: 128000, who: 'Rina' },
  { id: 't15', date: '2026-11-14', kind: 'income', category: 'income', label: 'Weekend tutoring, four sessions', amount: 1250000, who: 'Rina' },
  { id: 't16', date: '2026-11-15', kind: 'expense', category: 'savings', label: 'Transfer to emergency fund', amount: 2000000, who: 'Shared' },
  { id: 't17', date: '2026-11-16', kind: 'expense', category: 'groceries', label: 'Weekly shop — fish and greens', amount: 496000, who: 'Dimas' },
  { id: 't18', date: '2026-11-17', kind: 'expense', category: 'children', label: 'Story books and pencils', amount: 210000, who: 'Rina' },
  { id: 't19', date: '2026-11-18', kind: 'expense', category: 'utilities', label: 'Home internet, November', amount: 299000, who: 'Shared' },
  { id: 't20', date: '2026-11-19', kind: 'expense', category: 'eating', label: 'Dinner with grandparents', amount: 240000, who: 'Shared' },
  { id: 't21', date: '2026-11-20', kind: 'expense', category: 'utilities', label: 'Water bill', amount: 138000, who: 'Shared' },
  { id: 't22', date: '2026-11-21', kind: 'expense', category: 'health', label: 'Dental check for Bimo', amount: 275000, who: 'Shared' },
  { id: 't23', date: '2026-11-22', kind: 'expense', category: 'transport', label: 'Parking and tolls', amount: 75000, who: 'Dimas' },
  { id: 't24', date: '2026-11-23', kind: 'expense', category: 'household', label: 'Laundry service, two loads', amount: 90000, who: 'Rina' },
  { id: 't25', date: '2026-11-24', kind: 'expense', category: 'subscriptions', label: 'Film streaming, family plan', amount: 79000, who: 'Shared' },
  { id: 't26', date: '2026-11-24', kind: 'expense', category: 'subscriptions', label: 'Music app, monthly', amount: 55000, who: 'Dimas' },
  { id: 't27', date: '2026-11-25', kind: 'expense', category: 'eating', label: 'Coffee and snacks at the market', amount: 96000, who: 'Rina' },
  { id: 't28', date: '2026-11-25', kind: 'expense', category: 'personal', label: 'Haircuts, Rina and Nadia', amount: 80000, who: 'Rina' },
  { id: 't29', date: '2026-11-26', kind: 'expense', category: 'giving', label: 'Neighbourhood food bank', amount: 200000, who: 'Shared' },
];

export const SEED_BILLS = [
  { id: 'b1', label: 'House rent', due: '2026-11-01', amount: 3500000, paid: true },
  { id: 'b2', label: 'School fees', due: '2026-11-03', amount: 850000, paid: true },
  { id: 'b3', label: 'Electricity', due: '2026-11-12', amount: 412000, paid: true },
  { id: 'b4', label: 'Home internet', due: '2026-11-18', amount: 299000, paid: true },
  { id: 'b5', label: 'Water', due: '2026-11-20', amount: 138000, paid: true },
  { id: 'b6', label: 'Credit card statement', due: '2026-11-28', amount: 1275000, paid: false },
  { id: 'b7', label: 'Motorbike insurance', due: '2026-11-30', amount: 450000, paid: false },
];

export const SEED_GOALS = [
  { id: 'g1', label: 'Emergency fund', note: 'Six months of essentials, kept separate', target: 30000000, saved: 18400000, color: '#1f7a4d' },
  { id: 'g2', label: 'School fees 2027', note: 'Nadia and Bimo, next school year', target: 12000000, saved: 5250000, color: '#d95f8e' },
  { id: 'g3', label: 'Motorbike repair fund', note: 'Tyres, service and a new battery', target: 4000000, saved: 2800000, color: '#e08a2e' },
  { id: 'g4', label: 'Family trip to Solo', note: 'Train, two nights and meals', target: 9000000, saved: 3600000, color: '#3a8fd9' },
];

export const MEMBERS = [
  { name: 'Rina Prasetyo', role: 'Teacher, plus weekend tutoring', income: 13750000 },
  { name: 'Dimas Prasetyo', role: 'Workshop technician', income: 5750000 },
  { name: 'Nadia, 9', role: 'Primary school, year 4', income: 0 },
  { name: 'Bimo, 6', role: 'Kindergarten, final year', income: 0 },
];

export const HISTORY = [
  { label: 'Jun', income: 18200000, expense: 13900000 },
  { label: 'Jul', income: 18200000, expense: 14600000 },
  { label: 'Aug', income: 19500000, expense: 13200000 },
  { label: 'Sep', income: 18700000, expense: 14100000 },
  { label: 'Oct', income: 19500000, expense: 13840000 },
];

export const OCTOBER_BY_CATEGORY = {
  housing: 3500000, groceries: 2680000, utilities: 905000, transport: 640000,
  children: 1180000, health: 360000, household: 455000, eating: 690000,
  personal: 520000, subscriptions: 134000, giving: 150000, savings: 1600000,
};
