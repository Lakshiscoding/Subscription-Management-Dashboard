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

  const displayBudget = budget > 0 ? budget * currency.rate : 0;
  const pct = displayBudget > 0 ? Math.min((spent / displayBudget) * 100, 100) : 0;
  const over = displayBudget > 0 && spent > displayBudget;
  const near = displayBudget > 0 && !over && pct >= 80;
  const remaining = displayBudget > 0 ? displayBudget - spent : null;

  let statusText = '';
  if (budget > 0) {
    if (over)       statusText = `${fmt(spent - displayBudget, false, currency.code)} over budget`;
    else if (near)  statusText = `${fmt(remaining, false, currency.code)} left — almost there!`;
    else            statusText = `${fmt(remaining, false, currency.code)} remaining`;
  }

  const budgetInLocal = displayBudget > 0 ? fmt(displayBudget, false, currency.code) : null;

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
          <span className="spent-label">{fmt(spent, false, currency.code)}</span>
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

      {displayBudget > 0 && (
        <div className="progress-track">
          <div
            className={`progress-fill ${over ? 'fill-red' : near ? 'fill-amber' : 'fill-green'}`}
            style={{ width: `${pct}%` }}
          />
          <div className="progress-marker" style={{ left: '80%' }} title="80% threshold" />
        </div>
      )}

      {displayBudget === 0 && (
        <p className="budget-hint">Click <strong>Set budget</strong> to define your monthly limit in {currency.code}</p>
      )}
    </div>
  );
}
