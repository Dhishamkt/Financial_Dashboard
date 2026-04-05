import React, { useState } from "react";
import { useApp } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import BalanceTrendChart from "./components/BalanceTrendChart";
import SpendingBreakdownChart from "./components/SpendingBreakdownChart";
import TransactionsTable from "./components/TransactionsTable";
import InsightsSection from "./components/InsightsSection";
import AddTransactionModal from "./components/AddTransactionModal";
import "./styles/global.css";

function DashboardPage() {
  return (
    <div className="page">
      <SummaryCards />
      <div className="row">
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>
      <InsightsSection />
    </div>
  );
}

function TransactionsPage() {
  return (
    <div className="page">
      <TransactionsTable />
    </div>
  );
}

function InsightsPage() {
  return (
    <div className="page">
      <InsightsSection />
    </div>
  );
}

export default function App() {
  const { activeTab } = useApp();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Header onAddClick={() => setShowModal(true)} />
        {activeTab === "dashboard"    && <DashboardPage />}
        {activeTab === "transactions" && <TransactionsPage />}
        {activeTab === "insights"     && <InsightsPage />}
      </div>
      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}