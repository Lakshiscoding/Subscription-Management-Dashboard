import React, { useState, useRef, useEffect } from 'react';
import { CURRENCIES } from '../data/currencies';
import { useCurrency } from '../context/CurrencyContext';
import './CurrencySelector.css';

export default function CurrencySelector() {
  const { currency, changeCurrency, rateStatus } = useCurrency();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const dropRef = useRef();
  const searchRef = useRef();

  useEffect(() => {
    function handler(e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
        setSearch('');
      }
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => searchRef.current?.focus(), 60);
  }, [open]);

  const filtered = CURRENCIES.filter(c =>
    c.country.toLowerCase().includes(search.toLowerCase()) ||
    c.code.toLowerCase().includes(search.toLowerCase()) ||
    c.symbol.includes(search)
  );

  function select(c) {
    changeCurrency(c);
    setOpen(false);
    setSearch('');
  }

  return (
    <div className="cs-wrap" ref={dropRef}>
      <button className="cs-trigger" onClick={() => setOpen(v => !v)} title="Change currency">
        <span className="cs-flag">{currency.flag}</span>
        <span className="cs-code">{currency.code}</span>
        <span
          className="cs-rate-dot"
          title={rateStatus === 'live' ? 'Live rates' : rateStatus === 'cached' ? 'Cached rates (< 1h old)' : rateStatus === 'error' ? 'Using fallback rates' : 'Loading…'}
          data-status={rateStatus}
        />
        <span className={`cs-arrow ${open ? 'open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="cs-dropdown">
          <div className="cs-search-wrap">
            <span className="cs-search-icon">🔍</span>
            <input
              ref={searchRef}
              className="cs-search"
              placeholder="Search country or currency…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="cs-search-clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>
          <div className="cs-list">
            {filtered.length === 0 && (
              <div className="cs-empty">No results found</div>
            )}
            {filtered.map(c => (
              <button
                key={`${c.country}-${c.code}`}
                className={`cs-item ${currency.country === c.country ? 'selected' : ''}`}
                onClick={() => select(c)}
              >
                <span className="cs-item-flag">{c.flag}</span>
                <span className="cs-item-country">{c.country}</span>
                <span className="cs-item-code">{c.code}</span>
                <span className="cs-item-symbol">{c.symbol}</span>
                {currency.country === c.country && <span className="cs-check">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
