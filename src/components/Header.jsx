import React from "react";
import { useApp } from "../context/AppContext";
import "../styles/header.css";

const TITLES = {
  dashboard:    { title: "Dashboard",    sub: "Your financial overview for March 2024" },
  transactions: { title: "Transactions", sub: "All your income & expenses"              },
  insights:     { title: "Insights",     sub: "Spending patterns & observations"        },
};

export default function Header({ onAddClick }) {
  const { activeTab, role } = useApp();
  const { title, sub } = TITLES[activeTab] || TITLES.dashboard;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric",
  });

  return (
    <header className="header">
      <div>
        <div className="header-title">{title}</div>
        <div className="header-sub">{sub}</div>
      </div>
      <div className="header-right">
        <span className="header-date">{today}</span>
        {activeTab === "transactions" && (
          <button
            className="add-btn"
            onClick={onAddClick}
            disabled={role !== "admin"}
            title={role !== "admin" ? "Switch to Admin to add transactions" : ""}
          >
            + Add Transaction
          </button>
        )}
      </div>
    </header>
  );
}