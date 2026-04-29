import React, { useState, useRef, useEffect } from 'react';
import { POPULAR_SERVICES, CATEGORIES, BILLING_CYCLES, getServiceData, generateColor } from '../data/services';
import './AddModal.css';

export default function AddModal({ onAdd, onClose }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [cycle, setCycle] = useState('Monthly');
  const [category, setCategory] = useState('Other');
  const [renewDate, setRenewDate] = useState('');
  const [notes, setNotes] = useState('');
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
      id: Date.now(),
      name: name.trim(),
      price: parseFloat(price),
      cycle,
      category,
      renewDate,
      notes,
      color: svcData?.color || generateColor(name),
      emoji: svcData?.emoji || '💳',
      createdAt: new Date().toISOString(),
    };
    onAdd(sub);
  }

  const cats = CATEGORIES.filter(c => c !== 'All');

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Subscription</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label>Service Name</label>
            <div className="autocomplete-wrap">
              <input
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
              <label>Price</label>
              <input type="number" min="0" step="0.01" value={price} onChange={e => setPrice(e.target.value)} placeholder="9.99" />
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
              <input type="date" value={renewDate} onChange={e => setRenewDate(e.target.value)} />
            </div>
            <div className="field-group">
              <label>Notes (optional)</label>
              <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. Family plan" />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-add">Add Subscription ✓</button>
          </div>
        </form>
      </div>
    </div>
  );
}
