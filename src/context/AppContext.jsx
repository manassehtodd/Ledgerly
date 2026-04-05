import { createContext, useContext, useState } from "react";
import { mockTransactions } from "../data/transactions";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [filters, setFilters] = useState({ type: "all", category: "all", dateFrom: "", dateTo: "" });
  const [role, setRole] = useState("viewer"); // viewer or admin

  // Add a transaction
  function addTransaction(newTxn) {
    setTransactions((prev) => [...prev, newTxn]);
  }

  // Delete a transaction (admin only)
  function deleteTransaction(id) {
    if (role !== "admin") return; // guard clause
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  // Update a transaction (admin only)
  function updateTransaction(id, updatedData) {
    if (role !== "admin") return; // guard clause
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  }

  return (
    <AppContext.Provider
      value={{
        transactions,
        filters,
        setFilters,
        role,
        setRole,
        addTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}