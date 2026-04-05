import React, { createContext, useContext, useState, useMemo } from "react";
import { transactions as initialTransactions } from "../data/mockData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [role, setRole] = useState("viewer");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [activeTab, setActiveTab] = useState("dashboard");

  const filteredTransactions = useMemo(() => {
    let list = [...transactions];
    if (filterCategory !== "All") list = list.filter((t) => t.category === filterCategory);
    if (filterType !== "All") list = list.filter((t) => t.type === filterType);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }
    list.sort((a, b) => {
      let valA = sortField === "amount" ? Math.abs(a[sortField]) : a[sortField];
      let valB = sortField === "amount" ? Math.abs(b[sortField]) : b[sortField];
      if (valA < valB) return sortDir === "asc" ? -1 : 1;
      if (valA > valB) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return list;
  }, [transactions, filterCategory, filterType, searchQuery, sortField, sortDir]);

  const summary = useMemo(() => {
    const march = transactions.filter((t) => t.date.startsWith("2024-03"));
    const income   = march.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenses = march.filter((t) => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);
    return { totalBalance: 4620, income, expenses };
  }, [transactions]);

  function addTransaction(tx) {
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
  }

  function toggleSort(field) {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("desc"); }
  }

  return (
    <AppContext.Provider value={{
      transactions, filteredTransactions, summary,
      role, setRole,
      filterCategory, setFilterCategory,
      filterType, setFilterType,
      searchQuery, setSearchQuery,
      sortField, sortDir, toggleSort,
      activeTab, setActiveTab,
      addTransaction,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}