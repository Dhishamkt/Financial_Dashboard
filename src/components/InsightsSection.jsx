import React from "react";
import { useApp } from "../context/AppContext";
import { CATEGORY_COLORS } from "../data/mockData";
import "../styles/insights.css";

export default function InsightsSection() {
  const { transactions } = useApp();

  const march = transactions.filter((t) => t.date.startsWith("2024-03"));
  const feb   = transactions.filter((t) => t.date.startsWith("2024-02"));
  const marchExp   = march.filter((t) => t.type === "expense");
  const febExp     = feb.filter((t) => t.type === "expense");
  const marchTotal = marchExp.reduce((s, t) => s + Math.abs(t.amount), 0);
  const febTotal   = febExp.reduce((s, t) => s + Math.abs(t.amount), 0);

  const catMap = {};
  marchExp.forEach((t) => { catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount); });
  const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]);
  const topCategory = sorted[0] || ["N/A", 0];

  const marchIncome = march.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const savingsRate = marchIncome > 0 ? (((marchIncome - marchTotal) / marchIncome) * 100).toFixed(0) : 0;
  const diff    = marchTotal - febTotal;
  const diffPct = febTotal > 0 ? Math.abs(((diff / febTotal) * 100).toFixed(0)) : 0;
  const maxBar  = sorted[0]?.[1] || 1;

  return (
    <div>
      <p className="section-title">Key Insights</p>
      <div className="insights-grid">

        <div className="insight-card">
          <div className="insight-icon">🔥</div>
          <div className="insight-label">Highest Spending</div>
          <div className="insight-value" style={{ color: CATEGORY_COLORS[topCategory[0]] || "var(--accent)" }}>
            {topCategory[0]}
          </div>
          <div className="insight-desc">
            You spent <strong>${topCategory[1].toFixed(0)}</strong> on {topCategory[0]} this month.
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📊</div>
          <div className="insight-label">vs Last Month</div>
          <div className={`insight-value ${diff > 0 ? "insight-red" : "insight-green"}`}>
            {diff > 0 ? "+" : "-"}{diffPct}%
          </div>
          <div className="insight-desc">
            March <strong>${marchTotal.toFixed(0)}</strong> vs Feb <strong>${febTotal.toFixed(0)}</strong>
          </div>
          <div className="comparison-bar">
            <div className="bar-row">
              <span className="bar-label">Feb</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width:`${(febTotal/Math.max(marchTotal,febTotal))*100}%`, background:"var(--blue)" }} />
              </div>
              <span className="bar-amount">${febTotal.toFixed(0)}</span>
            </div>
            <div className="bar-row">
              <span className="bar-label">Mar</span>
              <div className="bar-track">
                <div className="bar-fill" style={{ width:`${(marchTotal/Math.max(marchTotal,febTotal))*100}%`, background:"var(--accent)" }} />
              </div>
              <span className="bar-amount">${marchTotal.toFixed(0)}</span>
            </div>
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">💰</div>
          <div className="insight-label">Savings Rate</div>
          <div className={`insight-value ${savingsRate >= 20 ? "insight-green" : "insight-red"}`}>
            {savingsRate}%
          </div>
          <div className="insight-desc">
            {savingsRate >= 20 ? "Great job! You're saving more than 20%." : "Try to save at least 20% of your income."}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon">📂</div>
          <div className="insight-label">Category Breakdown</div>
          <div className="insight-value">{sorted.length} categories</div>
          <div className="comparison-bar" style={{ marginTop:12 }}>
            {sorted.slice(0,4).map(([cat, val]) => (
              <div className="bar-row" key={cat}>
                <span className="bar-label" style={{ width:60, fontSize:10, color:"var(--text-2)" }}>{cat}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width:`${(val/maxBar)*100}%`, background: CATEGORY_COLORS[cat] || "var(--accent)" }} />
                </div>
                <span className="bar-amount">${val.toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}