import React from 'react';
import { toMonthly, CATEGORY_COLORS } from '../data/services';
import { useCurrency } from '../context/CurrencyContext';
import './SubCard.css';

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const diff = new Date(dateStr) - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function SubCard({ sub, onEdit, onDelete, style }) {
  const { fmt } = useCurrency();
  const sourceCurrencyCode = sub.currencyCode || 'USD';
  const monthly = toMonthly(sub.price, sub.cycle);
  const days = daysUntil(sub.renewDate);
  const catColor = CATEGORY_COLORS[sub.category] || '#8b5cf6';

  let renewTag = null;
  if (days !== null) {
    if (days < 0)      renewTag = { text: 'Expired',    cls: 'tag-red'    };
    else if (days === 0) renewTag = { text: 'Due Today!', cls: 'tag-red'  };
    else if (days <= 3)  renewTag = { text: `${days}d left`, cls: 'tag-amber' };
    else if (days <= 7)  renewTag = { text: `${days}d left`, cls: 'tag-yellow' };
    else                 renewTag = { text: `${days}d left`, cls: 'tag-muted'  };
  }

  const cycleSuffix = sub.cycle === 'Monthly' ? 'mo' : sub.cycle === 'Yearly' ? 'yr' : sub.cycle === 'Weekly' ? 'wk' : 'qtr';

  return (
    <div className="sub-card" style={style}>
      <div className="sub-card-accent" style={{ background: sub.color }} />
      <div className="sub-avatar" style={{ background: `${sub.color}22`, border: `1px solid ${sub.color}44` }}>
        <span>{sub.emoji}</span>
      </div>
      <div className="sub-info">
        <div className="sub-name-row">
          <span className="sub-name">{sub.name}</span>
          <span className="sub-cat-pill" style={{ background: `${catColor}22`, color: catColor }}>
            {sub.category}
          </span>
        </div>
        <div className="sub-meta">
          <span className="sub-cycle">{sub.cycle}</span>
          {renewTag && <span className={`renew-tag ${renewTag.cls}`}>{renewTag.text}</span>}
          {sub.notes && <span className="sub-note">· {sub.notes}</span>}
        </div>
      </div>
      <div className="sub-right">
        <div className="sub-price">
          {fmt(sub.price, false, sourceCurrencyCode)}<span>/{cycleSuffix}</span>
        </div>
        {sub.cycle !== 'Monthly' && (
          <div className="sub-monthly">{fmt(monthly, false, sourceCurrencyCode)}/mo</div>
        )}
        <div className="sub-actions">
          <button className="edit-btn" onClick={() => onEdit(sub)} title="Edit subscription">✏️</button>
          <button className="delete-btn" onClick={() => onDelete(sub.id)} title="Remove subscription">✕</button>
        </div>
      </div>
    </div>
  );
}
