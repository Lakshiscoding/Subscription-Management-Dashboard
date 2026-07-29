import React from 'react';
import { CATEGORY_COLORS, toMonthly } from '../data/services';
import { useCurrency } from '../context/CurrencyContext';
import './SpendChart.css';

export default function SpendChart({ subs }) {
  const { currency, fmt, toDisplayAmount } = useCurrency();
  if (!subs.length) return null;

  const byCategory = {};
  subs.forEach(s => {
    const monthly = toMonthly(s.price, s.cycle);
    const displayedMonthly = toDisplayAmount(monthly, s.currencyCode || 'USD');
    byCategory[s.category] = (byCategory[s.category] || 0) + displayedMonthly;
  });

  const total = Object.values(byCategory).reduce((a, b) => a + b, 0);
  const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);

  let cumulative = 0;
  const segments = entries.map(([cat, val]) => {
    const pct = (val / total) * 100;
    const color = CATEGORY_COLORS[cat] || '#8b5cf6';
    const seg = { cat, val, pct, color, start: cumulative };
    cumulative += pct;
    return seg;
  });

  const conicParts = segments.map(s =>
    `${s.color} ${s.start.toFixed(1)}% ${(s.start + s.pct).toFixed(1)}%`
  ).join(', ');

  return (
    <div className="chart-card">
      <h3 className="chart-title">Spending by Category</h3>
      <div className="chart-body">
        <div className="donut-wrap">
          <div className="donut" style={{ background: `conic-gradient(${conicParts})` }} />
          <div className="donut-center">
            <div className="donut-total">{fmt(total, true, currency.code)}</div>
            <div className="donut-label">/ month</div>
          </div>
        </div>
        <div className="chart-legend">
          {segments.map(s => (
            <div className="legend-item" key={s.cat}>
              <span className="legend-dot" style={{ background: s.color }} />
              <span className="legend-cat">{s.cat}</span>
              <span className="legend-val">{fmt(s.val, false, currency.code)}</span>
              <span className="legend-pct">{s.pct.toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
