// Subscription Management Dashboard Main Application Component
import React, { useState, useEffect, useMemo } from 'react';
import StatCard from './components/StatCard';
import SubCard from './components/SubCard';
import AddModal from './components/AddModal';
import SpendChart from './components/SpendChart';
import BudgetBar from './components/BudgetBar';
import CurrencySelector from './components/CurrencySelector';
import { CurrencyProvider, useCurrency } from './context/CurrencyContext';
import { CATEGORIES, toMonthly } from './data/services';
import './App.css';

const DEMO_SUBS = [
  { id: 1, name: "Netflix", price: 15.99, cycle: "Monthly", category: "Streaming", renewDate: "", notes: "4K Plan", color: "#E50914", emoji: "🎬", createdAt: new Date().toISOString() },
  { id: 2, name: "Spotify", price: 9.99, cycle: "Monthly", category: "Music", renewDate: "", notes: "", color: "#1DB954", emoji: "🎵", createdAt: new Date().toISOString() },
  { id: 3, name: "Adobe Creative Cloud", price: 599.99, cycle: "Yearly", category: "Productivity", renewDate: "", notes: "", color: "#FF0000", emoji: "🎨", createdAt: new Date().toISOString() },
  { id: 4, name: "GitHub", price: 4.00, cycle: "Monthly", category: "Developer", renewDate: "", notes: "Pro plan", color: "#6e40c9", emoji: "🐙", createdAt: new Date().toISOString() },
];

function Dashboard() {
  const { currency, fmt, toDisplayAmount } = useCurrency();
  const [subs, setSubs] = useState(() => {
    try {
      const saved = localStorage.getItem('subtracker_v2');
      return saved ? JSON.parse(saved) : DEMO_SUBS;
    } catch { return DEMO_SUBS; }
  });
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem('subtracker_budget');
    return saved ? parseFloat(saved) : 0;
  });
  const [showModal, setShowModal] = useState(false);
  const [editingSub, setEditingSub] = useState(null);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [dismissedWarning, setDismissedWarning] = useState(false);

  useEffect(() => {
    localStorage.setItem('subtracker_v2', JSON.stringify(subs));
  }, [subs]);

  useEffect(() => {
    localStorage.setItem('subtracker_budget', budget.toString());
    setDismissedWarning(false); 
  }, [budget]);

  function handleBudgetChange(val) {
    setBudget(val);
  }

  function addSub(sub) {
    setSubs(prev => [sub, ...prev]);
    setShowModal(false);
    setEditingSub(null);
  }

  function updateSub(updatedSub) {
    setSubs(prev => prev.map(s => s.id === updatedSub.id ? updatedSub : s));
    setShowModal(false);
    setEditingSub(null);
  }

  function handleEdit(sub) {
    setEditingSub(sub);
    setShowModal(true);
  }

  function deleteSub(id) {
    setSubs(prev => prev.filter(s => s.id !== id));
  }

  const totalMonthly = useMemo(() =>
    subs.reduce((acc, s) => acc + toDisplayAmount(toMonthly(s.price, s.cycle), s.currencyCode || 'USD'), 0), [subs, toDisplayAmount]);
  const totalYearly = totalMonthly * 12;
  const avgCost = subs.length ? totalMonthly / subs.length : 0;
  const displayBudget = budget > 0 ? budget * currency.rate : 0;
  const mostExpensive = subs.reduce((top, s) => {
    const m = toDisplayAmount(toMonthly(s.price, s.cycle), s.currencyCode || 'USD');
    const topMonthly = top ? toDisplayAmount(toMonthly(top.price, top.cycle), top.currencyCode || 'USD') : 0;
    return m > topMonthly ? s : top;
  }, null);

  const filtered = useMemo(() => {
    let list = subs.filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = activeCategory === 'All' || s.category === activeCategory;
      return matchSearch && matchCat;
    });
    if (sortBy === 'price') list = [...list].sort((a, b) => {
      const aValue = toDisplayAmount(toMonthly(a.price, a.cycle), a.currencyCode || 'USD');
      const bValue = toDisplayAmount(toMonthly(b.price, b.cycle), b.currencyCode || 'USD');
      return bValue - aValue;
    });
    else if (sortBy === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'recent') list = [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  }, [subs, search, activeCategory, sortBy, toDisplayAmount]);

  const usedCategories = ['All', ...CATEGORIES.filter(c => c !== 'All' && subs.some(s => s.category === c))];

  return (
    <div className="app">
      {}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-logo">💳</div>
          <div>
            <h1 className="brand-name">SubTracker</h1>
            <p className="brand-tagline">Manage your subscriptions</p>
          </div>
        </div>
        <div className="header-actions">
          <CurrencySelector />
          <button className="add-btn" onClick={() => { setEditingSub(null); setShowModal(true); }}>
            <span className="add-btn-icon">+</span>
            Add Subscription
          </button>
        </div>
      </header>

      <main className="app-main">
        {budget > 0 && totalMonthly > displayBudget && !dismissedWarning && (
          <div className="warning-banner">
            <span className="warning-icon">🚨</span>
            <div className="warning-text">
              <strong>Budget exceeded!</strong> You're spending <strong>{fmt(totalMonthly, false, currency.code)}/mo</strong> — that's <strong>{fmt(totalMonthly - displayBudget, false, currency.code)}</strong> over your <strong>{fmt(displayBudget, false, currency.code)}</strong> limit.
            </div>
            <button className="warning-dismiss" onClick={() => setDismissedWarning(true)}>✕</button>
          </div>
        )}
        <section className="stats-grid">
          <StatCard
            label="Monthly Spend"
            value={fmt(totalMonthly, false, currency.code)}
            sub={`${fmt(totalYearly, false, currency.code)} / year`}
            icon="💰"
            gradient="linear-gradient(135deg,#8b5cf6,#ec4899)"
            delay={0}
          />
          <StatCard
            label="Active Subs"
            value={subs.length}
            sub={`${usedCategories.length - 1} categories`}
            icon="📋"
            gradient="linear-gradient(135deg,#06b6d4,#3b82f6)"
            delay={80}
          />
          <StatCard
            label="Avg per Sub"
            value={fmt(avgCost, false, currency.code)}
            sub="per month"
            icon="📊"
            gradient="linear-gradient(135deg,#10b981,#06b6d4)"
            delay={160}
          />
          <StatCard
            label={budget > 0 ? 'Budget Left' : 'Most Expensive'}
            value={
              budget > 0
                ? (totalMonthly > displayBudget ? `−${fmt(totalMonthly - displayBudget, false, currency.code)}` : fmt(displayBudget - totalMonthly, false, currency.code))
                : (mostExpensive ? fmt(toMonthly(mostExpensive.price, mostExpensive.cycle), false, mostExpensive.currencyCode || 'USD') : '—')
            }
            sub={budget > 0 ? (totalMonthly > displayBudget ? '⚠️ Over budget!' : 'of budget left') : (mostExpensive?.name || 'None')}
            icon={budget > 0 ? (totalMonthly > displayBudget ? '🚨' : '✅') : '🏆'}
            gradient={budget > 0 && totalMonthly > displayBudget ? 'linear-gradient(135deg,#ef4444,#ec4899)' : 'linear-gradient(135deg,#f59e0b,#ef4444)'}
            delay={240}
          />
        </section>

        <BudgetBar spent={totalMonthly} budget={budget} onBudgetChange={handleBudgetChange} />

        <div className="content-grid">
          <aside className="sidebar">
            <SpendChart subs={subs} />
            {subs.length === 0 && (
              <div className="empty-chart">
                <div className="empty-icon">📉</div>
                <p>Add subscriptions to see your spending breakdown</p>
              </div>
            )}
          </aside>

          <section className="list-section">
            <div className="filters-bar">
              <div className="search-wrap">
                <span className="search-icon">🔍</span>
                <input
                  className="search-input"
                  placeholder="Search subscriptions…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                {search && <button className="search-clear" onClick={() => setSearch('')}>✕</button>}
              </div>
              <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                <option value="name">A–Z</option>
                <option value="price">Price ↓</option>
                <option value="recent">Recent</option>
              </select>
            </div>

            <div className="cat-tabs">
              {usedCategories.map(c => (
                <button
                  key={c}
                  className={`cat-tab ${activeCategory === c ? 'active' : ''}`}
                  onClick={() => setActiveCategory(c)}
                >
                  {c}
                  {c !== 'All' && (
                    <span className="tab-count">{subs.filter(s => s.category === c).length}</span>
                  )}
                </button>
              ))}
            </div>

            <div className="sub-list">
              {filtered.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🔎</div>
                  <h3>No subscriptions found</h3>
                  <p>{search ? `No results for "${search}"` : 'Add your first subscription!'}</p>
                  {!search && (
                    <button className="empty-add-btn" onClick={() => { setEditingSub(null); setShowModal(true); }}>+ Add Now</button>
                  )}
                </div>
              ) : (
                filtered.map((sub, i) => (
                  <SubCard
                    key={sub.id}
                    sub={sub}
                    onEdit={handleEdit}
                    onDelete={deleteSub}
                    style={{ animationDelay: `${i * 50}ms` }}
                  />
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      {showModal && (
        <AddModal
          initialSub={editingSub}
          onAdd={addSub}
          onUpdate={updateSub}
          onClose={() => { setShowModal(false); setEditingSub(null); }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CurrencyProvider>
      <Dashboard />
    </CurrencyProvider>
  );
}