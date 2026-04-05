import React from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/mockData";
import "../styles/transactions.css";

function fmt(amount) {
  const abs = Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: 2 });
  return (amount > 0 ? "+" : "-") + "$" + abs;
}

export default function TransactionsTable() {
  const {
    filteredTransactions,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    searchQuery, setSearchQuery,
    sortField, sortDir, toggleSort,
  } = useApp();

  const SortArrow = ({ field }) => {
    if (sortField !== field) return <span className="sort-arrow">⇅</span>;
    return <span className="sort-arrow">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="transactions-page">
      <div className="tx-filters">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select className="filter-select" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option>All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="tx-table-wrap">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">No transactions match your filters.</div>
        ) : (
          <table className="tx-table">
            <thead>
              <tr>
                <th className={sortField === "date" ? "sorted" : ""} onClick={() => toggleSort("date")}>Date <SortArrow field="date" /></th>
                <th>Description</th>
                <th className={sortField === "category" ? "sorted" : ""} onClick={() => toggleSort("category")}>Category <SortArrow field="category" /></th>
                <th>Type</th>
                <th className={sortField === "amount" ? "sorted" : ""} onClick={() => toggleSort("amount")} style={{ textAlign:"right" }}>Amount <SortArrow field="amount" /></th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <tr key={tx.id}>
                  <td style={{ color:"var(--text-3)" }}>{tx.date}</td>
                  <td><div className="tx-desc">{tx.description}</div></td>
                  <td><span className="tx-cat">{tx.category}</span></td>
                  <td><span className={`tag tag-${tx.type}`}>{tx.type}</span></td>
                  <td style={{ textAlign:"right" }}>
                    <span className={`amount-${tx.type}`} style={{ fontFamily:"var(--font-display)", fontWeight:700 }}>
                      {fmt(tx.amount)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <div className="tx-count">Showing {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? "s" : ""}</div>
    </div>
  );
}