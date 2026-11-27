// Money formatting and hand-drawn SVG charts. No chart library and no
// canvas: a category donut, six months of income-versus-spending bars,
// and the progress meters used by envelopes and goals.
export function rupiah(amount) {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  return sign + 'Rp ' + Math.abs(rounded).toLocaleString('id-ID');
}

export function rupiahShort(amount) {
  const abs = Math.abs(amount);
  if (abs >= 1000000) return 'Rp ' + (amount / 1000000).toFixed(1).replace('.', ',').replace(',0', '') + ' jt';
  if (abs >= 1000) return 'Rp ' + Math.round(amount / 1000) + ' rb';
  return rupiah(amount);
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function donutChart(rows, total) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let travelled = 0;
  const segments = rows.map((row) => {
    const share = total > 0 ? row.value / total : 0;
    const length = Math.max(share * circumference - 2, 0);
    const segment = '<circle cx="75" cy="75" r="' + radius + '" fill="none" stroke="' + row.color +
      '" stroke-width="24" stroke-dasharray="' + length.toFixed(1) + ' ' + (circumference - length).toFixed(1) +
      '" stroke-dashoffset="' + (-travelled).toFixed(1) + '" transform="rotate(-90 75 75)"><title>' +
      escapeHtml(row.label) + ': ' + rupiah(row.value) + '</title></circle>';
    travelled += share * circumference;
    return segment;
  }).join('');
  return '<svg class="donut" viewBox="0 0 150 150" role="img" aria-label="Spending by category">' + segments +
    '<text x="75" y="71" text-anchor="middle" class="donut-total">' + rupiahShort(total) + '</text>' +
    '<text x="75" y="89" text-anchor="middle" class="donut-caption">spent in November</text></svg>';
}

export function historyBars(rows) {
  const width = 640;
  const height = 250;
  const leftPad = 58;
  const bottomPad = 26;
  const topPad = 14;
  const peak = Math.max(1, ...rows.flatMap((row) => [row.income, row.expense]));
  const plotHeight = height - bottomPad - topPad;
  const slot = (width - leftPad - 10) / rows.length;
  const barWidth = Math.min(24, slot / 3.2);
  const yFor = (value) => topPad + plotHeight - (value / peak) * plotHeight;
  let grid = '';
  for (let step = 0; step <= 4; step += 1) {
    const value = (peak / 4) * step;
    const y = yFor(value);
    grid += '<line x1="' + leftPad + '" y1="' + y.toFixed(1) + '" x2="' + (width - 6) + '" y2="' + y.toFixed(1) +
      '" class="grid-line"/><text x="' + (leftPad - 6) + '" y="' + (y + 3).toFixed(1) +
      '" text-anchor="end" class="axis-text">' + rupiahShort(value) + '</text>';
  }
  const bars = rows.map((row, index) => {
    const centre = leftPad + slot * index + slot / 2;
    const incomeHeight = (row.income / peak) * plotHeight;
    const expenseHeight = (row.expense / peak) * plotHeight;
    return '<g><rect x="' + (centre - barWidth - 2).toFixed(1) + '" y="' + yFor(row.income).toFixed(1) +
      '" width="' + barWidth.toFixed(1) + '" height="' + incomeHeight.toFixed(1) + '" rx="3" class="bar-income"><title>' +
      escapeHtml(row.label) + ' income ' + rupiah(row.income) + '</title></rect>' +
      '<rect x="' + (centre + 2).toFixed(1) + '" y="' + yFor(row.expense).toFixed(1) +
      '" width="' + barWidth.toFixed(1) + '" height="' + expenseHeight.toFixed(1) + '" rx="3" class="bar-expense"><title>' +
      escapeHtml(row.label) + ' spending ' + rupiah(row.expense) + '</title></rect>' +
      '<text x="' + centre.toFixed(1) + '" y="' + (height - 7) + '" text-anchor="middle" class="axis-text">' +
      escapeHtml(row.label) + '</text></g>';
  }).join('');
  return '<svg class="history-chart" viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="Income and spending by month">' +
    grid + bars + '</svg><div class="chart-legend"><span><i class="swatch income"></i>Income</span>' +
    '<span><i class="swatch expense"></i>Spending</span></div>';
}

export function meter(pct, color) {
  const clamped = Math.min(Math.max(pct, 0), 100);
  const tone = pct > 100 ? ' meter-over' : pct >= 85 ? ' meter-warn' : '';
  const style = color ? ' style="width:' + clamped.toFixed(1) + '%;background:' + color + '"' : ' style="width:' + clamped.toFixed(1) + '%"';
  return '<div class="meter' + tone + '" role="progressbar" aria-valuenow="' + Math.round(pct) +
    '" aria-valuemin="0" aria-valuemax="100"><span' + style + '></span></div>';
}

export function shortDate(iso) {
  const parts = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return parts[2] + ' ' + months[parts[1] - 1];
}
