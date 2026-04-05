import { useState } from "react";
import { useApp } from "../context/AppContext";
import { exportToCSV } from "../utils/exportToCSV";

export default function Transactions() {
  const { transactions, role, deleteTransaction, updateTransaction } = useApp();

  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState({from: "", to: ""});

  const filteredTransactions = transactions.filter((t) => {
  // Type filter
  if (typeFilter !== "all" && t.type !== typeFilter) return false;

  // Category filter
  if (categoryFilter !== "all" && t.category !== categoryFilter) return false;

  // Date filter
  const tDate = new Date(t.date);
  if (dateFilter.from && tDate < new Date(dateFilter.from)) return false;
  if (dateFilter.to && tDate > new Date(dateFilter.to)) return false;

  return true;
});

const [editingId, setEditingId] = useState(null);
const [editData, setEditData] = useState({ date: "", type: "", category: "", amount: "" });

function editTransaction(t) {
  setEditingId(t.id);
  setEditData({ ...t });
}

function saveEdit() {
  updateTransaction(editingId, editData);
  setEditingId(null);
}

  return (
    <div className="mt-8 p-5">
      <div className="flex justify-end">
        <button
  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mb-4"
  onClick={() => exportToCSV(filteredTransactions)}
>
  Download CSV
</button>
      </div>
      <h2 className="text-xl font-semibold mb-4">Transactions</h2>

      <div className="flex gap-4 mb-4">
  {/* Type Filter */}
  <select
    className="p-2 border rounded"
    value={typeFilter}
    onChange={(e) => setTypeFilter(e.target.value)}
  >
    <option value="all">All Types</option>
    <option value="income">Income</option>
    <option value="expense">Expense</option>
  </select>

  {/* Category Filter */}
  <select
    className="p-2 border rounded"
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
  >
    <option value="all">All Categories</option>
    {[
      ...new Set(transactions.map((t) => t.category))
    ].map((cat) => (
      <option key={cat} value={cat}>{cat}</option>
    ))}
  </select>

  {/* Date Filters */}
  <span className="flex items-center">From:</span>
  <input
    type="date"
    className="p-2 border rounded"
    value={dateFilter.from}
    onChange={(e) => setDateFilter((prev) => ({ ...prev, from: e.target.value }))}
  />
  <span className="flex items-center">To:</span>
  <input
    type="date"
    className="p-2 border rounded"
    value={dateFilter.to}
    onChange={(e) => setDateFilter((prev) => ({ ...prev, to: e.target.value }))}
  />
</div>
      <table className="w-full border border-gray-200">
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
              <td className="p-2">{editingId === t.id ? (
                <input
                  type="date"
                  value={editData.date}
                  onChange={(e) => setEditData((prev) => ({ ...prev, date: e.target.value }))}
                  className="border p-1 rounded"
                />
              ):(new Date(t.date).toLocaleDateString())}</td>
              <td className="p-2">{editingId === t.id ? (
                <select
                  value={editData.type}
                  onChange={(e) => setEditData((prev) => ({ ...prev, type: e.target.value }))}
                  className="border p-1 rounded"
                >
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              ):(t.type)}</td>
              <td className="p-2">{editingId === t.id ? (
                <input
                  type="text"
                  value={editData.category}
                  onChange={(e) => setEditData((prev) => ({ ...prev, category: e.target.value }))}
                  className="border p-1 rounded"
                />
              ):(t.category)}</td>
              <td className="p-2 text-right">{editingId === t.id ? (
                <input
                  type="number"
                  value={editData.amount}
                  onChange={(e) => setEditData((prev) => ({ ...prev, amount: e.target.value }))}
                  className="border p-1 rounded"
                />
              ):(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(t.amount))}</td>
              {role === "admin" && (
                <td className="p-2 text-center">
                  {editingId === t.id ? (
  <>
    <button className="text-green-600 mr-2" onClick={saveEdit}>Save</button>
    <button className="text-gray-600" onClick={() => setEditingId(null)}>Cancel</button>
  </>
) : (
  <>
    <button className="text-blue-600 mr-2" onClick={() => editTransaction(t)}>Edit</button>
    <button className="text-red-600" onClick={() => deleteTransaction(t.id)}>Delete</button>
  </>
)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}