// Small hand-drawn SVG charts: a spending donut and an income-vs-spending
// bar chart. No library, no canvas — plain SVG the browser renders as-is.

export function money(n) {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  return sign + '$' + abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(n) {
  if (Math.abs(n) >= 1000) return '$' + (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return '$' + Math.round(n);
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Donut of spending shares. slices: [{label, value, color}], total in middle.
export function donutChart(slices, total) {
  const r = 62;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const rings = slices.map((s) => {
    const frac = total > 0 ? s.value / total : 0;
    const dash = Math.max(frac * c - 2, 0);
    const seg = `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${s.color}" stroke-width="26"
      stroke-dasharray="${dash.toFixed(1)} ${(c - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"
      transform="rotate(-90 80 80)"><title>${esc(s.label)}: ${money(s.value)}</title></circle>`;
    offset += frac * c;
    return seg;
  }).join('');
  return `<svg class="donut" viewBox="0 0 160 160" width="180" height="180" role="img" aria-label="Spending by category, total ${money(total)}">
    ${rings}
    <text x="80" y="76" text-anchor="middle" font-size="15" font-weight="bold" fill="#0a3a3e">${moneyShort(total)}</text>
    <text x="80" y="94" text-anchor="middle" font-size="10" fill="#5a6b66">spent</text>
  </svg>`;
}

// Grouped bars: one pair (income, spending) per month.
// months: [{label, income, spending}]
export function monthlyBars(months) {
  const w = 640;
  const h = 260;
  const padL = 44;
  const padB = 28;
  const padT = 12;
  const max = Math.max(1, ...months.flatMap((m) => [m.income, m.spending]));
  const plotH = h - padB - padT;
  const slot = (w - padL - 8) / months.length;
  const barW = Math.min(26, slot / 3);
  const y = (v) => padT + plotH - (v / max) * plotH;

  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const yy = y(v);
    grid += `<line x1="${padL}" y1="${yy}" x2="${w - 4}" y2="${yy}" stroke="#e7dcc8" stroke-width="1"/>
      <text x="${padL - 5}" y="${yy + 3}" text-anchor="end" font-size="9" fill="#5a6b66">${moneyShort(v)}</text>`;
  }

  const bars = months.map((m, i) => {
    const cx = padL + slot * i + slot / 2;
    const incH = (m.income / max) * plotH;
    const outH = (m.spending / max) * plotH;
    return `<g>
      <rect x="${(cx - barW - 2).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${incH.toFixed(1)}" rx="3" fill="#3d8b5f"><title>${esc(m.label)} income ${money(m.income)}</title></rect>
      <rect x="${(cx + 2).toFixed(1)}" y="${y(m.spending).toFixed(1)}" width="${barW}" height="${outH.toFixed(1)}" rx="3" fill="#e8a13d"><title>${esc(m.label)} spending ${money(m.spending)}</title></rect>
      <text x="${cx.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="#5a6b66">${esc(m.label)}</text>
    </g>`;
  }).join('');

  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img" aria-label="Income and spending by month">${grid}${bars}</svg>
  <div class="split-legend"><span><span class="dot" style="background:#3d8b5f"></span>Income</span><span><span class="dot" style="background:#e8a13d"></span>Spending</span></div>`;
}

// One labelled progress bar. pct may exceed 100; the fill clamps visually.
export function progressBar(pct) {
  const cls = pct > 100 ? 'over' : pct >= 85 ? 'warn' : '';
  const width = Math.min(Math.max(pct, 0), 100);
  return `<div class="bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><span class="${cls}" style="width:${width.toFixed(1)}%"></span></div>`;
}
