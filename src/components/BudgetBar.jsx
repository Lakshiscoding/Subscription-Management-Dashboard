import React, { useState, useRef, useEffect } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import './BudgetBar.css';

export default function BudgetBar({ spent, budget, onBudgetChange }) {
  const { fmt, currency } = useCurrency();
  const [editing, setEditing] = useState(false);
  const [input, setInput] = useState('');
  const inputRef = useRef();

  useEffect(() => {
    if (editing) {

      const localValue = budget > 0 ? (budget * currency.rate).toFixed(2) : '';
      setInput(localValue);
      setTimeout(() => inputRef.current?.select(), 50);
    }
  }, [editing, budget, currency.rate]);

  function save() {
    const val = parseFloat(input);

    if (!isNaN(val) && val > 0) onBudgetChange(val / currency.rate);
    setEditing(false);
  }

  function handleKey(e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') setEditing(false);
  }

  const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const over = budget > 0 && spent > budget;
  const near = budget > 0 && !over && pct >= 80;
  const remaining = budget > 0 ? budget - spent : null;

  let statusText = '';
  if (budget > 0) {
    if (over)       statusText = `${fmt(spent - budget)} over budget`;
    else if (near)  statusText = `${fmt(remaining)} left — almost there!`;
    else            statusText = `${fmt(remaining)} remaining`;
  }

  const budgetInLocal = budget > 0 ? fmt(budget) : null;

  return (
    <div className={`budget-bar-card ${over ? 'over' : near ? 'near' : ''}`}>
      <div className="budget-header">
        <div className="budget-title-row">
          <span className="budget-label">Monthly Budget</span>
          {statusText && (
            <span className={`budget-status ${over ? 'status-red' : near ? 'status-amber' : 'status-green'}`}>
              {statusText}
            </span>
          )}
        </div>

        <div className="budget-right">
          <span className="spent-label">{fmt(spent)}</span>
          <span className="budget-sep">/</span>
          {editing ? (
            <div className="budget-edit-wrap">
              <span className="budget-currency">{currency.symbol}</span>
              <input
                ref={inputRef}
                className="budget-input"
                type="number"
                min="1"
                step="1"
                value={input}
                onChange={e => setInput(e.target.value)}
                onBlur={save}
                onKeyDown={handleKey}
                placeholder="0"
              />
            </div>
          ) : (
            <button className="budget-set-btn" onClick={() => setEditing(true)}>
              {budgetInLocal || 'Set budget'}
            </button>
          )}
        </div>
      </div>

      {budget > 0 && (
        <div className="progress-track">
          <div
            className={`progress-fill ${over ? 'fill-red' : near ? 'fill-amber' : 'fill-green'}`}
            style={{ width: `${pct}%` }}
          />
          <div className="progress-marker" style={{ left: '80%' }} title="80% threshold" />
        </div>
      )}

      {budget === 0 && (
        <p className="budget-hint">Click <strong>Set budget</strong> to define your monthly limit in {currency.code}</p>
      )}
    </div>
  );
}
