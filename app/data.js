// Seed data for the sample household (the Hartley family) and the shared
// category catalogue. The store copies this into localStorage on first
// visit; after that the household's own edits are what the site shows.

export const CATEGORIES = [
  { name: 'Housing', color: '#0f5257', group: 'Needs' },
  { name: 'Groceries', color: '#3d8b5f', group: 'Needs' },
  { name: 'Utilities', color: '#7a9e43', group: 'Needs' },
  { name: 'Transport', color: '#4a7fa5', group: 'Needs' },
  { name: 'Health', color: '#b56576', group: 'Needs' },
  { name: 'Kids & school', color: '#e8a13d', group: 'Needs' },
  { name: 'Dining out', color: '#d97b4f', group: 'Wants' },
  { name: 'Entertainment', color: '#8e6bbf', group: 'Wants' },
  { name: 'Subscriptions', color: '#5b8e7d', group: 'Wants' },
  { name: 'Other', color: '#9c8b70', group: 'Wants' },
];

export const INCOME_SOURCES = ['Salary — Maya', 'Salary — Daniel', 'Freelance work', 'Other income'];

export function categoryColor(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.color : '#9c8b70';
}

export function categoryGroup(name) {
  const found = CATEGORIES.find((c) => c.name === name);
  return found ? found.group : 'Wants';
}

// Monthly spending limits per category, in dollars.
export const SEED_BUDGETS = {
  Housing: 1650,
  Groceries: 720,
  Utilities: 260,
  Transport: 280,
  Health: 180,
  'Kids & school': 220,
  'Dining out': 240,
  Entertainment: 160,
  Subscriptions: 110,
  Other: 150,
};

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 12000, saved: 7450, note: 'Three months of essentials, kept in the savings account.' },
  { id: 'g2', name: 'Family trip to Kyoto', target: 4500, saved: 1980, note: 'Flights and a small machiya stay, planned for April.' },
  { id: 'g3', name: 'New washing machine', target: 900, saved: 640, note: 'The old one rattles through every spin cycle.' },
];

// Each transaction: id, date (YYYY-MM-DD), description, kind ('in' | 'out'),
// category (an expense category, or an income source when kind is 'in'),
// amount in dollars.
export const SEED_TRANSACTIONS = [
  // ---- June 2026 ----
  { id: 't57', date: '2026-06-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't58', date: '2026-06-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't59', date: '2026-06-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't60', date: '2026-06-05', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 158.2 },
  { id: 't61', date: '2026-06-09', description: 'Electricity bill', kind: 'out', category: 'Utilities', amount: 82.4 },
  { id: 't62', date: '2026-06-12', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 144.65 },
  { id: 't63', date: '2026-06-15', description: 'Monthly transit passes', kind: 'out', category: 'Transport', amount: 118 },
  { id: 't64', date: '2026-06-19', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 151.3 },
  { id: 't65', date: '2026-06-22', description: 'Barbecue supplies for the street party', kind: 'out', category: 'Dining out', amount: 67.9 },
  { id: 't66', date: '2026-06-26', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 149.85 },
  { id: 't67', date: '2026-06-27', description: 'Streaming and music plans', kind: 'out', category: 'Subscriptions', amount: 42.97 },

  // ---- July 2026 ----
  { id: 't68', date: '2026-07-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't69', date: '2026-07-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't70', date: '2026-07-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't71', date: '2026-07-04', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 166.4 },
  { id: 't72', date: '2026-07-08', description: 'Water and broadband', kind: 'out', category: 'Utilities', amount: 91.75 },
  { id: 't73', date: '2026-07-11', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 152.1 },
  { id: 't74', date: '2026-07-14', description: 'Train tickets — day at the coast', kind: 'out', category: 'Transport', amount: 86.5 },
  { id: 't75', date: '2026-07-18', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 159.75 },
  { id: 't76', date: '2026-07-21', description: 'Ice creams and fish and chips', kind: 'out', category: 'Dining out', amount: 54.3 },
  { id: 't77', date: '2026-07-25', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 148.6 },
  { id: 't78', date: '2026-07-28', description: 'Sun cream and beach towels', kind: 'out', category: 'Other', amount: 43.2 },

  // ---- August 2026 ----
  { id: 't79', date: '2026-08-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't80', date: '2026-08-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't81', date: '2026-08-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't82', date: '2026-08-05', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 161.9 },
  { id: 't83', date: '2026-08-08', description: 'Electricity bill', kind: 'out', category: 'Utilities', amount: 88.15 },
  { id: 't84', date: '2026-08-12', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 147.35 },
  { id: 't85', date: '2026-08-15', description: 'Petrol for the family visit', kind: 'out', category: 'Transport', amount: 74.6 },
  { id: 't86', date: '2026-08-19', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 155.2 },
  { id: 't87', date: '2026-08-22', description: 'Back-to-school shoes', kind: 'out', category: 'Kids & school', amount: 96 },
  { id: 't88', date: '2026-08-26', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 150.45 },
  { id: 't89', date: '2026-08-29', description: 'Freelance brochure design', kind: 'in', category: 'Freelance work', amount: 380 },

  // ---- September 2026 ----
  { id: 't01', date: '2026-09-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't02', date: '2026-09-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't03', date: '2026-09-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't04', date: '2026-09-03', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 168.4 },
  { id: 't05', date: '2026-09-05', description: 'Electricity bill', kind: 'out', category: 'Utilities', amount: 96.2 },
  { id: 't06', date: '2026-09-07', description: 'Monthly transit passes', kind: 'out', category: 'Transport', amount: 118 },
  { id: 't07', date: '2026-09-10', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 152.75 },
  { id: 't08', date: '2026-09-12', description: 'School supplies for Priya', kind: 'out', category: 'Kids & school', amount: 84.3 },
  { id: 't09', date: '2026-09-14', description: 'Pizza night with the neighbours', kind: 'out', category: 'Dining out', amount: 58.5 },
  { id: 't10', date: '2026-09-17', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 141.1 },
  { id: 't11', date: '2026-09-19', description: 'Freelance logo commission', kind: 'in', category: 'Freelance work', amount: 450 },
  { id: 't12', date: '2026-09-21', description: 'Pharmacy — inhaler refill', kind: 'out', category: 'Health', amount: 34.8 },
  { id: 't13', date: '2026-09-24', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 159.9 },
  { id: 't14', date: '2026-09-26', description: 'Streaming and music plans', kind: 'out', category: 'Subscriptions', amount: 42.97 },
  { id: 't15', date: '2026-09-28', description: 'Cinema tickets, family of four', kind: 'out', category: 'Entertainment', amount: 64 },

  // ---- October 2026 ----
  { id: 't16', date: '2026-10-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't17', date: '2026-10-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't18', date: '2026-10-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't19', date: '2026-10-04', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 171.25 },
  { id: 't20', date: '2026-10-06', description: 'Water and broadband', kind: 'out', category: 'Utilities', amount: 88.4 },
  { id: 't21', date: '2026-10-08', description: 'Petrol and parking', kind: 'out', category: 'Transport', amount: 132.6 },
  { id: 't22', date: '2026-10-11', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 148.2 },
  { id: 't23', date: '2026-10-13', description: 'Dentist check-ups', kind: 'out', category: 'Health', amount: 120 },
  { id: 't24', date: '2026-10-15', description: 'Birthday dinner for Grandma', kind: 'out', category: 'Dining out', amount: 112.4 },
  { id: 't25', date: '2026-10-18', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 163.55 },
  { id: 't26', date: '2026-10-20', description: 'Winter coats for the kids', kind: 'out', category: 'Kids & school', amount: 139.98 },
  { id: 't27', date: '2026-10-22', description: 'Sold the spare bike', kind: 'in', category: 'Other income', amount: 180 },
  { id: 't28', date: '2026-10-25', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 155.3 },
  { id: 't29', date: '2026-10-27', description: 'Streaming and music plans', kind: 'out', category: 'Subscriptions', amount: 42.97 },
  { id: 't30', date: '2026-10-29', description: 'Board game for family night', kind: 'out', category: 'Entertainment', amount: 39.5 },

  // ---- November 2026 ----
  { id: 't31', date: '2026-11-01', description: 'Maya — monthly salary', kind: 'in', category: 'Salary — Maya', amount: 3420 },
  { id: 't32', date: '2026-11-01', description: 'Daniel — monthly salary', kind: 'in', category: 'Salary — Daniel', amount: 2890 },
  { id: 't33', date: '2026-11-02', description: 'Rent — Maple Street flat', kind: 'out', category: 'Housing', amount: 1650 },
  { id: 't34', date: '2026-11-03', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 176.85 },
  { id: 't35', date: '2026-11-05', description: 'Electricity and gas', kind: 'out', category: 'Utilities', amount: 121.6 },
  { id: 't36', date: '2026-11-07', description: 'Monthly transit passes', kind: 'out', category: 'Transport', amount: 118 },
  { id: 't37', date: '2026-11-09', description: 'School trip contribution', kind: 'out', category: 'Kids & school', amount: 45 },
  { id: 't38', date: '2026-11-10', description: 'Weekly shop — market hall', kind: 'out', category: 'Groceries', amount: 149.6 },
  { id: 't39', date: '2026-11-12', description: 'Freelance website fixes', kind: 'in', category: 'Freelance work', amount: 620 },
  { id: 't40', date: '2026-11-14', description: 'Sushi lunch, date day', kind: 'out', category: 'Dining out', amount: 74.2 },
  { id: 't41', date: '2026-11-16', description: 'Pharmacy — vitamins and plasters', kind: 'out', category: 'Health', amount: 28.45 },
  { id: 't42', date: '2026-11-17', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 161.35 },
  { id: 't43', date: '2026-11-19', description: 'Streaming and music plans', kind: 'out', category: 'Subscriptions', amount: 42.97 },
  { id: 't44', date: '2026-11-21', description: 'Theatre tickets — school play', kind: 'out', category: 'Entertainment', amount: 52 },
  { id: 't45', date: '2026-11-23', description: 'Weekly shop — FreshMart', kind: 'out', category: 'Groceries', amount: 158.9 },
  { id: 't46', date: '2026-11-25', description: 'New kettle', kind: 'out', category: 'Other', amount: 39.99 },
  { id: 't47', date: '2026-11-06', description: 'Car insurance, monthly', kind: 'out', category: 'Transport', amount: 148 },
  { id: 't48', date: '2026-11-08', description: 'Swimming lessons — Priya and Tom', kind: 'out', category: 'Kids & school', amount: 72 },
  { id: 't49', date: '2026-11-15', description: 'Cabin deposit — weekend in the hills', kind: 'out', category: 'Entertainment', amount: 210 },
  { id: 't50', date: '2026-11-18', description: 'Winter boots for Maya', kind: 'out', category: 'Other', amount: 89.5 },
  { id: 't51', date: '2026-11-20', description: 'Bulk store run — pantry staples', kind: 'out', category: 'Groceries', amount: 132.4 },
  { id: 't52', date: '2026-11-22', description: 'Mobile phone plans', kind: 'out', category: 'Subscriptions', amount: 55 },
  { id: 't53', date: '2026-11-24', description: 'Takeaway curry, Friday treat', kind: 'out', category: 'Dining out', amount: 46.8 },
  { id: 't54', date: '2026-10-09', description: 'Car insurance, monthly', kind: 'out', category: 'Transport', amount: 148 },
  { id: 't55', date: '2026-10-16', description: 'Mobile phone plans', kind: 'out', category: 'Subscriptions', amount: 55 },
  { id: 't56', date: '2026-10-23', description: 'Plumber — leaking tap fixed', kind: 'out', category: 'Housing', amount: 95 },
];
