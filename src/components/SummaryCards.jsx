import React from "react";
import { useApp } from "../context/AppContext";
import "../styles/cards.css";

function fmt(n) {
  return "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0 });
}

export default function SummaryCards() {
  const { summary } = useApp();
  const { totalBalance, income, expenses } = summary;

  const cards = [
    { label: "Total Balance",    value: fmt(totalBalance), cls: "accent", icon: "◈", sub: "Current account balance", accentColor: "var(--accent)" },
    { label: "Monthly Income",   value: fmt(income),       cls: "green",  icon: "↑", sub: "March 2024",              accentColor: "var(--green)"  },
    { label: "Monthly Expenses", value: fmt(expenses),     cls: "red",    icon: "↓", sub: "March 2024",              accentColor: "var(--red)"    },
  ];

  return (
    <div className="cards-grid">
      {cards.map((card) => (
        <div key={card.label} className="summary-card" style={{ "--card-accent": card.accentColor }}>
          <div className="card-label">{card.label}</div>
          <div className={`card-value ${card.cls}`}>{card.value}</div>
          <div className="card-sub">{card.sub}</div>
          <span className="card-icon">{card.icon}</span>
        </div>
      ))}
    </div>
  );
}