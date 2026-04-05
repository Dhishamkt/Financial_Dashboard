import React from "react";
import { useApp } from "../context/AppContext";
import "../styles/sidebar.css";

const NAV = [
  { id: "dashboard",    icon: "▦",  label: "Dashboard"    },
  { id: "transactions", icon: "⇌",  label: "Transactions" },
  { id: "insights",     icon: "◈",  label: "Insights"     },
];

export default function Sidebar() {
  const { activeTab, setActiveTab, role, setRole } = useApp();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Fin<span>Flow</span></div>

      {NAV.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${activeTab === item.id ? "active" : ""}`}
          onClick={() => setActiveTab(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}

      <div className="sidebar-spacer" />

      <div className="sidebar-role">
        <label>Role</label>
        <select
          className="role-select"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
        <div className={`role-badge ${role}`}>
          <span className="role-dot" />
          {role === "admin" ? "Admin — full access" : "Viewer — read only"}
        </div>
      </div>
    </aside>
  );
}