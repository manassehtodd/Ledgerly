import { useState } from "react";
import { useApp } from "../context/AppContext";
import { exportToCSV } from "../utils/exportToCSV";

export default function Transactions() {
  const { transactions, role, deleteTransaction, updateTransaction } = useApp();

  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState({ from: "", to: "" });
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    date: "",
    type: "",
    category: "",
    amount: "",
  });

  const filteredTransactions = transactions.filter((t) => {
    if (typeFilter !== "all" && t.type !== typeFilter) return false;

    if (categoryFilter !== "all" && t.category !== categoryFilter) return false;

    const tDate = new Date(t.date);
    if (dateFilter.from && tDate < new Date(dateFilter.from)) return false;
    if (dateFilter.to && tDate > new Date(dateFilter.to)) return false;

    return true;
  });

  function editTransaction(t) {
    setEditingId(t.id);
    setEditData({ ...t });
  }

  function saveEdit() {
    updateTransaction(editingId, editData);
    setEditingId(null);
  }

  const categories = [...new Set(transactions.map((t) => t.category))];

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);

  const renderActions = (transaction) => {
    if (editingId === transaction.id) {
      return (
        <>
          <button className="text-green-600" onClick={saveEdit}>
            Save
          </button>
          <button className="text-gray-600" onClick={() => setEditingId(null)}>
            Cancel
          </button>
        </>
      );
    }

    return (
      <>
        <button className="text-blue-600" onClick={() => editTransaction(transaction)}>
          Edit
        </button>
        <button className="text-red-600" onClick={() => deleteTransaction(transaction.id)}>
          Delete
        </button>
      </>
    );
  };

  return (
    <div className="mt-8 p-4 sm:p-5">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-xl font-semibold">Transactions</h2>
        <button
          className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 sm:w-auto"
          onClick={() => exportToCSV(filteredTransactions)}
        >
          Download CSV
        </button>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 rounded-lg border border-gray-200 bg-white p-4 sm:grid-cols-2 xl:grid-cols-4">
        <select
          className="w-full rounded border p-2"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="w-full rounded border p-2"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <label className="flex flex-col gap-1 text-sm text-gray-700">
          <span>From</span>
          <input
            type="date"
            className="w-full rounded border p-2"
            value={dateFilter.from}
            onChange={(e) =>
              setDateFilter((prev) => ({ ...prev, from: e.target.value }))
            }
          />
        </label>

        <label className="flex flex-col gap-1 text-sm text-gray-700">
          <span>To</span>
          <input
            type="date"
            className="w-full rounded border p-2"
            value={dateFilter.to}
            onChange={(e) =>
              setDateFilter((prev) => ({ ...prev, to: e.target.value }))
            }
          />
        </label>
      </div>

      <div className="space-y-4 md:hidden">
        {filteredTransactions.map((t) => (
          <div key={t.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-gray-500">Date</p>
                {editingId === t.id ? (
                  <input
                    type="date"
                    value={editData.date}
                    onChange={(e) =>
                      setEditData((prev) => ({ ...prev, date: e.target.value }))
                    }
                    className="mt-1 w-full rounded border p-2"
                  />
                ) : (
                  <p className="font-medium">{new Date(t.date).toLocaleDateString()}</p>
                )}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  t.type === "income"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {editingId === t.id ? editData.type : t.type}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                {editingId === t.id ? (
                  <input
                    type="text"
                    value={editData.category}
                    onChange={(e) =>
                      setEditData((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="mt-1 w-full rounded border p-2"
                  />
                ) : (
                  <p className="font-medium">{t.category}</p>
                )}
              </div>

              <div>
                <p className="text-sm text-gray-500">Amount</p>
                {editingId === t.id ? (
                  <input
                    type="number"
                    value={editData.amount}
                    onChange={(e) =>
                      setEditData((prev) => ({ ...prev, amount: e.target.value }))
                    }
                    className="mt-1 w-full rounded border p-2"
                  />
                ) : (
                  <p className="font-semibold">{formatCurrency(t.amount)}</p>
                )}
              </div>

              {editingId === t.id && (
                <div>
                  <p className="text-sm text-gray-500">Type</p>
                  <select
                    value={editData.type}
                    onChange={(e) =>
                      setEditData((prev) => ({ ...prev, type: e.target.value }))
                    }
                    className="mt-1 w-full rounded border p-2"
                  >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                </div>
              )}
            </div>

            {role === "admin" && (
              <div className="mt-4 flex flex-wrap gap-4 border-t border-gray-100 pt-3 text-sm font-medium">
                {renderActions(t)}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Date</th>
            <th className="p-2 text-left">Type</th>
            <th className="p-2 text-left">Category</th>
            <th className="p-2 text-left">Amount</th>
            {role === "admin" && <th className="p-2 text-center"></th>}
          </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((t, i) => (
              <tr key={t.id} className={`border-t ${i % 2 === 0 ? "bg-gray-50" : ""}`}>
                <td className="p-2">
                  {editingId === t.id ? (
                    <input
                      type="date"
                      value={editData.date}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, date: e.target.value }))
                      }
                      className="w-full rounded border p-1"
                    />
                  ) : (
                    new Date(t.date).toLocaleDateString()
                  )}
                </td>
                <td className="p-2">
                  {editingId === t.id ? (
                    <select
                      value={editData.type}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, type: e.target.value }))
                      }
                      className="w-full rounded border p-1"
                    >
                      <option value="income">Income</option>
                      <option value="expense">Expense</option>
                    </select>
                  ) : (
                    t.type
                  )}
                </td>
                <td className="p-2">
                  {editingId === t.id ? (
                    <input
                      type="text"
                      value={editData.category}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, category: e.target.value }))
                      }
                      className="w-full rounded border p-1"
                    />
                  ) : (
                    t.category
                  )}
                </td>
                <td className="p-2 text-right">
                  {editingId === t.id ? (
                    <input
                      type="number"
                      value={editData.amount}
                      onChange={(e) =>
                        setEditData((prev) => ({ ...prev, amount: e.target.value }))
                      }
                      className="w-full rounded border p-1"
                    />
                  ) : (
                    formatCurrency(t.amount)
                  )}
                </td>
                {role === "admin" && (
                  <td className="p-2 text-center">
                    <div className="flex items-center justify-center gap-3">
                      {renderActions(t)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
