import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import toast from "react-hot-toast";

export default function TransactionTable() {
  const {
    transactions,
    search,
    setSearch,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    role,
    deleteTransaction,
    editTransaction,
    categoryFilter,
    setCategoryFilter,
  } = useContext(AppContext);

  const [groupByCategory, setGroupByCategory] = useState(false);
  const [editingTx, setEditingTx] = useState(null);

  // 🔍 Filtering
  let filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (filter !== "all") {
    filtered = filtered.filter((t) => t.type === filter);
  }

  if (categoryFilter !== "all") {
    filtered = filtered.filter((t) => t.category === categoryFilter);
  }

  // 🔽 Sorting
  if (sortBy === "amount") {
    filtered.sort((a, b) => b.amount - a.amount);
  } else {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // 📊 Grouping
  let grouped = {};
  if (groupByCategory) {
    grouped = filtered.reduce((acc, curr) => {
      acc[curr.category] = acc[curr.category] || [];
      acc[curr.category].push(curr);
      return acc;
    }, {});
  }

  return (
    <div>

      {/* 🔧 Controls */}
      <div className="flex flex-col md:flex-row flex-wrap gap-2 mb-4">

        <input
          placeholder="Search..."
          className="border p-2 rounded dark:bg-gray-700 dark:text-white"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 rounded dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded dark:bg-gray-700 dark:text-white"
        >
          <option value="date">Date</option>
          <option value="amount">Amount</option>
        </select>

        <select
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border p-2 rounded dark:bg-gray-700 dark:text-white"
        >
          <option value="all">All Categories</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Salary">Salary</option>
        </select>

        <button
          onClick={() => setGroupByCategory(!groupByCategory)}
          className="border px-3 py-2 rounded bg-gray-200 dark:bg-gray-700 dark:text-white"
        >
          {groupByCategory ? "Show Table" : "Group by Category"}
        </button>
      </div>

      {/* ❌ EMPTY STATE */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="text-5xl mb-3">📭</div>

          <h3 className="text-lg font-semibold dark:text-white">
            No Transactions Found
          </h3>

          <p className="text-gray-500 text-sm mb-3">
            Try adjusting filters or add a new transaction
          </p>

          {role === "admin" && (
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              + Add Transaction
            </button>
          )}
        </div>
      ) : groupByCategory ? (
        /* 📊 GROUPED VIEW */
        <div className="space-y-4">
          {Object.entries(grouped).map(([category, items]) => {
            const total = items.reduce((sum, t) => sum + t.amount, 0);

            return (
              <div
                key={category}
                className="border p-3 rounded bg-white dark:bg-gray-800"
              >
                <h3 className="font-bold dark:text-white">{category}</h3>

                <p className="text-sm text-gray-500 mb-2">
                  Total: ₹{total}
                </p>

                {items.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center border-b py-1 text-sm md:text-base"
                  >
                    <span className="dark:text-white">{t.date}</span>
                    <span className="dark:text-white">₹{t.amount}</span>
                    <span className="dark:text-white">{t.type}</span>

                    {role === "admin" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingTx(t)}
                          className="text-blue-500 text-xs md:text-sm"
                        >
                          Edit
                        </button>

                        <button
onClick={() => {
  deleteTransaction(t.id);
  toast.success("Transaction deleted 🗑️");
}}
                          className="text-red-500 text-xs md:text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      ) : (
        /* 📋 TABLE VIEW */
        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px] border bg-white dark:bg-gray-800 rounded-lg overflow-hidden">

            <thead className="bg-gray-200 dark:bg-gray-700">
              <tr>
                <th className="p-2">Date</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Category</th>
                <th className="p-2">Type</th>
                {role === "admin" && <th className="p-2">Actions</th>}
              </tr>
            </thead>

            <tbody>
              {filtered.map((t) => (
                <tr
                  key={t.id}
                  className="text-center border-t hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <td className="p-2 dark:text-white">{t.date}</td>
                  <td className="p-2 dark:text-white">₹{t.amount}</td>
                  <td className="p-2 dark:text-white">{t.category}</td>
                  <td className="p-2 dark:text-white">{t.type}</td>

                  {role === "admin" && (
                    <td className="p-2">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => setEditingTx(t)}
                          className="text-blue-500 text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteTransaction(t.id)}
                          className="text-red-500 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

      {/* ✏️ EDIT MODAL */}
      {editingTx && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl w-[90%] md:w-[400px] space-y-3">

            <h2 className="font-bold dark:text-white">
              Edit Transaction
            </h2>

            <input
              type="number"
              value={editingTx.amount}
              onChange={(e) =>
                setEditingTx({
                  ...editingTx,
                  amount: Number(e.target.value),
                })
              }
              className="border p-2 w-full rounded"
            />

            <input
              value={editingTx.category}
              onChange={(e) =>
                setEditingTx({
                  ...editingTx,
                  category: e.target.value,
                })
              }
              className="border p-2 w-full rounded"
            />

            <select
              value={editingTx.type}
              onChange={(e) =>
                setEditingTx({
                  ...editingTx,
                  type: e.target.value,
                })
              }
              className="border p-2 w-full rounded"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <input
              type="date"
              value={editingTx.date}
              onChange={(e) =>
                setEditingTx({
                  ...editingTx,
                  date: e.target.value,
                })
              }
              className="border p-2 w-full rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingTx(null)}
                className="px-3 py-1 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  editTransaction(editingTx);
                  setEditingTx(null);  toast.success("Transaction updated ✏️");
                }}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Save
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}