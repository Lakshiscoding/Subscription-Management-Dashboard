import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_CURRENCY, formatCurrency, CURRENCIES } from '../data/currencies';

const CurrencyContext = createContext(null);

const RATES_CACHE_KEY = 'subtracker_rates_cache';
const RATES_TTL_MS = 60 * 60 * 1000; 

function getCurrencyByCode(code) {
  return CURRENCIES.find(c => c.code === code) || DEFAULT_CURRENCY;
}

function loadCachedRates() {
  try {
    const raw = localStorage.getItem(RATES_CACHE_KEY);
    if (!raw) return null;
    const { rates, fetchedAt } = JSON.parse(raw);
    if (Date.now() - fetchedAt < RATES_TTL_MS) return rates;
  } catch {  }
  return null;
}

function applyLiveRates(liveRates) {
  CURRENCIES.forEach(c => {
    if (liveRates[c.code] !== undefined) {
      c.rate = liveRates[c.code];
    }
  });
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      const saved = localStorage.getItem('subtracker_currency');
      return saved ? JSON.parse(saved) : DEFAULT_CURRENCY;
    } catch {
      return DEFAULT_CURRENCY;
    }
  });

  const [rateStatus, setRateStatus] = useState('idle');

  useEffect(() => {
    const cached = loadCachedRates();
    if (cached) {
      applyLiveRates(cached);

      setCurrency(prev => {
        const fresh = CURRENCIES.find(c => c.country === prev.country);
        return fresh ? { ...fresh } : prev;
      });
      setRateStatus('cached');
      return; 
    }

    setRateStatus('loading');
    fetch('https://open.er-api.com/v6/latest/USD')
      .then(res => {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then(data => {
        if (data.result !== 'success' || !data.rates) throw new Error('Bad response');
        const rates = data.rates;

        localStorage.setItem(RATES_CACHE_KEY, JSON.stringify({
          rates,
          fetchedAt: Date.now(),
        }));

        applyLiveRates(rates);

        setCurrency(prev => {
          const fresh = CURRENCIES.find(c => c.country === prev.country);
          return fresh ? { ...fresh } : prev;
        });
        setRateStatus('live');
      })
      .catch(err => {
        console.warn('[SubTracker] Live rate fetch failed, using fallback rates.', err);
        setRateStatus('error');
      });
  }, []); 

  function changeCurrency(newCurrency) {

    const fresh = CURRENCIES.find(c => c.country === newCurrency.country) || newCurrency;
    setCurrency({ ...fresh });
    localStorage.setItem('subtracker_currency', JSON.stringify({ ...fresh }));
  }

  function toDisplayAmount(amount, sourceCurrencyCode = 'USD') {
    const sourceCurrency = getCurrencyByCode(sourceCurrencyCode);
    return (amount * currency.rate) / sourceCurrency.rate;
  }

  function fmt(amount, compact = false, sourceCurrencyCode = 'USD') {
    return formatCurrency(amount, currency, compact, getCurrencyByCode(sourceCurrencyCode));
  }

  return (
    <CurrencyContext.Provider value={{ currency, changeCurrency, fmt, toDisplayAmount, rateStatus }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider');
  return ctx;
}
