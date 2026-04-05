import React from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { balanceTrend } from "../data/mockData";
import "../styles/charts.css";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"var(--bg-card)", border:"1px solid var(--border)", borderRadius:8, padding:"10px 14px" }}>
      <div style={{ color:"var(--text-3)", fontSize:11, marginBottom:4 }}>{label}</div>
      <div style={{ color:"var(--accent)", fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>
        ${payload[0].value.toLocaleString()}
      </div>
    </div>
  );
};

export default function BalanceTrendChart() {
  return (
    <div className="chart-card" style={{ flex: 1.4 }}>
      <div className="chart-header">
        <div>
          <div className="chart-title">Balance Trend</div>
          <div className="chart-sub">Last 6 months</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={balanceTrend} margin={{ top:5, right:5, bottom:0, left:0 }}>
          <defs>
            <linearGradient id="accentGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#c8f135" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#c8f135" stopOpacity={0}   />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill:"var(--text-3)", fontSize:11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill:"var(--text-3)", fontSize:11 }} axisLine={false} tickLine={false}
            tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} width={40} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke:"var(--accent)", strokeWidth:1, strokeDasharray:"4 4" }} />
          <Area type="monotone" dataKey="balance" stroke="#c8f135" strokeWidth={2.5}
            fill="url(#accentGrad)" dot={{ fill:"#c8f135", r:4, strokeWidth:0 }} activeDot={{ r:6, fill:"#c8f135" }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}