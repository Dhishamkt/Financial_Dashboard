import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useApp } from "../context/AppContext";
import { CATEGORY_COLORS } from "../data/mockData";
import "../styles/charts.css";

export default function SpendingBreakdownChart() {
  const { transactions } = useApp();

  const march = transactions.filter((t) => t.date.startsWith("2024-03") && t.type === "expense");
  const map = {};
  march.forEach((t) => { map[t.category] = (map[t.category] || 0) + Math.abs(t.amount); });
  const data = Object.entries(map).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
  const total = data.reduce((s, d) => s + d.value, 0);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const { name, value } = payload[0].payload;
    return (
      <div style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:8, padding:"10px 14px" }}>
        <div style={{ color:"var(--text-3)", fontSize:11 }}>{name}</div>
        <div style={{ color:"var(--text-1)", fontWeight:700, fontSize:15 }}>${value.toFixed(0)}</div>
        <div style={{ color:"var(--text-3)", fontSize:11 }}>{((value/total)*100).toFixed(1)}%</div>
      </div>
    );
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <div className="chart-title">Spending Breakdown</div>
          <div className="chart-sub">March 2024</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
            {data.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#666"} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="legend">
        {data.map((entry) => (
          <div key={entry.name} className="legend-item">
            <span className="legend-dot" style={{ background: CATEGORY_COLORS[entry.name] || "#666" }} />
            {entry.name}
          </div>
        ))}
      </div>
    </div>
  );
}