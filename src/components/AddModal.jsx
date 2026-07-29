import React, { useState, useRef, useEffect } from 'react';
import { POPULAR_SERVICES, CATEGORIES, BILLING_CYCLES, getServiceData, generateColor } from '../data/services';
import { useCurrency } from '../context/CurrencyContext';
import './AddModal.css';

export default function AddModal({ onAdd, onUpdate, initialSub, onClose }) {
  const { currency, toDisplayAmount } = useCurrency();
  const isEditing = Boolean(initialSub);

  const [name, setName] = useState(() => initialSub ? initialSub.name : '');
  const [price, setPrice] = useState(() => {
    if (!initialSub) return '';
    const displayed = toDisplayAmount(initialSub.price, initialSub.currencyCode || 'USD');
    return Number.isInteger(displayed) ? displayed.toString() : displayed.toFixed(2);
  });
  const [cycle, setCycle] = useState(() => initialSub ? initialSub.cycle : 'Monthly');
  const [category, setCategory] = useState(() => initialSub ? initialSub.category : 'Other');
  const [renewDate, setRenewDate] = useState(() => initialSub ? initialSub.renewDate : '');
  const [notes, setNotes] = useState(() => initialSub ? initialSub.notes : '');
  const [suggestions, setSuggestions] = useState([]);
  const [showSug, setShowSug] = useState(false);
  const nameRef = useRef();

  useEffect(() => { nameRef.current?.focus(); }, []);

  function handleNameChange(val) {
    setName(val);
    if (val.length > 1) {
      const matches = POPULAR_SERVICES.filter(s =>
        s.name.toLowerCase().includes(val.toLowerCase())
      ).slice(0, 5);
      setSuggestions(matches);
      setShowSug(matches.length > 0);
    } else {
      setShowSug(false);
    }
  }

  function pickSuggestion(svc) {
    setName(svc.name);
    setCategory(svc.category);
    setShowSug(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !price) return;
    const svcData = getServiceData(name);
    const sub = {
      id: initialSub ? initialSub.id : Date.now(),
      name: name.trim(),
      price: parseFloat(price),
      currencyCode: currency.code,
      currencySymbol: currency.symbol,
      cycle,
      category,
      renewDate,
      notes,
      color: svcData?.color || initialSub?.color || generateColor(name),
      emoji: svcData?.emoji || initialSub?.emoji || '💳',
      createdAt: initialSub ? initialSub.createdAt : new Date().toISOString(),
    };

    if (isEditing && onUpdate) {
      onUpdate(sub);
    } else {
      onAdd(sub);
    }
  }

  function setPresetDate(type) {
    const d = new Date();
    if (type === '1wk') {
      d.setDate(d.getDate() + 7);
    } else if (type === '1mo') {
      d.setMonth(d.getMonth() + 1);
    } else if (type === '1yr') {
      d.setFullYear(d.getFullYear() + 1);
    } else if (type === 'next1st') {
      d.setMonth(d.getMonth() + 1, 1);
    }
    const iso = d.toISOString().split('T')[0];
    setRenewDate(iso);
  }

  const cats = CATEGORIES.filter(c => c !== 'All');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{isEditing ? 'Edit Subscription' : 'Add Subscription'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="subscription-name">Service Name</label>
            <div className="autocomplete-wrap">
              <input
                id="subscription-name"
                ref={nameRef}
                value={name}
                onChange={e => handleNameChange(e.target.value)}
                placeholder="e.g. Netflix, Spotify…"
                autoComplete="off"
              />
              {showSug && (
                <div className="suggestions">
                  {suggestions.map(s => (
                    <button type="button" key={s.name} className="suggestion-item" onClick={() => pickSuggestion(s)}>
                      <span>{s.emoji}</span>
                      <span>{s.name}</span>
                      <span className="sug-cat">{s.category}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="row-fields">
            <div className="field-group">
              <label htmlFor="subscription-price">Price</label>
              <div className="price-input-wrap">
                <span className="price-currency">{currency.symbol}</span>
                <input
                  id="subscription-price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={e => setPrice(e.target.value)}
                  placeholder={currency.code === 'INR' ? '199' : '9.99'}
                />
              </div>
            </div>
            <div className="field-group">
              <label>Billing Cycle</label>
              <select value={cycle} onChange={e => setCycle(e.target.value)}>
                {BILLING_CYCLES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>

          <div className="field-group">
            <label>Category</label>
            <div className="cat-grid">
              {cats.map(c => (
                <button type="button" key={c}
                  className={`cat-btn ${category === c ? 'active' : ''}`}
                  onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="row-fields">
            <div className="field-group">
              <label>Next Renewal Date</label>
              <div className="custom-date-field">
                <div className="date-input-wrap">
                  <span className="date-icon">📅</span>
                  <input
                    type="date"
                    className="custom-date-input"
                    value={renewDate}
                    onChange={e => setRenewDate(e.target.value)}
                  />
                  {renewDate && (
                    <button type="button" className="date-clear-btn" onClick={() => setRenewDate('')} title="Clear date">✕</button>
                  )}
                </div>
                <div className="date-presets">
                  <button type="button" className="preset-btn" onClick={() => setPresetDate('1mo')}>+1 Month</button>
                  <button type="button" className="preset-btn" onClick={() => setPresetDate('1yr')}>+1 Year</button>
                  <button type="button" className="preset-btn" onClick={() => setPresetDate('next1st')}>1st Next Mo</button>
                </div>
              </div>
            </div>
            <div className="field-group">
              <label>Notes (optional)</label>
              <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Family plan" />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-add">
              {isEditing ? 'Save Changes ✓' : 'Add Subscription ✓'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
