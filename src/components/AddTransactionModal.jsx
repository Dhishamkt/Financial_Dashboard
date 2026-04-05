import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import "../styles/modal.css";

const EXPENSE_CATS = CATEGORIES.filter((c) => c !== "All" && c !== "Income");

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp();

  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    type: "expense",
  });

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit() {
    if (!form.description.trim() || !form.amount) return;
    const amt = parseFloat(form.amount);
    addTransaction({
      ...form,
      amount: form.type === "expense" ? -Math.abs(amt) : Math.abs(amt),
      category: form.type === "income" ? "Income" : form.category,
    });
    onClose();
  }

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <div className="modal-title">Add Transaction</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="form-group">
          <label className="form-label">Type</label>
          <div className="type-toggle">
            <button className={`type-btn ${form.type === "income" ? "active-income" : ""}`} onClick={() => handleChange("type", "income")}>↑ Income</button>
            <button className={`type-btn ${form.type === "expense" ? "active-expense" : ""}`} onClick={() => handleChange("type", "expense")}>↓ Expense</button>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <input className="form-input" placeholder="e.g. Grocery Store" value={form.description} onChange={(e) => handleChange("description", e.target.value)} />
        </div>

        <div className="form-group">
          <label className="form-label">Amount ($)</label>
          <input className="form-input" type="number" min="0" placeholder="0.00" value={form.amount} onChange={(e) => handleChange("amount", e.target.value)} />
        </div>

        {form.type === "expense" && (
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" value={form.category} onChange={(e) => handleChange("category", e.target.value)}>
              {EXPENSE_CATS.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Date</label>
          <input className="form-input" type="date" value={form.date} onChange={(e) => handleChange("date", e.target.value)} />
        </div>

        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-submit" onClick={handleSubmit}>Add Transaction</button>
        </div>
      </div>
    </div>
  );
}