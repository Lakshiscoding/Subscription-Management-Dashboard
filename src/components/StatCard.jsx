import React from 'react';
import './StatCard.css';

export default function StatCard({ label, value, sub, icon, gradient, delay = 0 }) {
  return (
    <div className="stat-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="stat-icon" style={{ background: gradient }}>{icon}</div>
      <div className="stat-body">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
      <div className="stat-glow" style={{ background: gradient }} />
    </div>
  );
}
