import { useContext, useState } from "react";
import { AppContext } from "./context/AppContext";
import SummaryCard from "./components/SummaryCard";
import TransactionTable from "./components/TransactionTable";
import RoleSwitcher from "./components/RoleSwitcher";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import { motion as Motion } from "framer-motion";
import { exportCSV, exportJSON } from "./utils/export";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";

function App() {
  const { transactions, role, addTransaction, darkMode, setDarkMode } =
    useContext(AppContext);

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    date: "",
  });

  const handleSubmit = () => {
    if (!form.amount || !form.category || !form.date){
      toast.error("Please fill all fields ❌");
       return;}

    addTransaction({
      ...form,
      amount: Number(form.amount),
    });
    
    toast.success("Transaction added ✅");
    setForm({
      amount: "",
      category: "",
      type: "expense",
      date: "",
    });
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  return (
    <>
    <Toaster position="top-right"  toastOptions={{
    style: {
      background: "#1f2937",
      color: "#fff",
      borderRadius: "10px",
    },
  }} reverseOrder={false} />
    <div className="min-h-screen p-6 space-y-6 transition-colors duration-500 
    bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 
    dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      {/* Toggle */}
      <Motion.button
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: darkMode ? 180 : 0 }}
        onClick={() => setDarkMode(!darkMode)}
        className="px-4 py-2 rounded bg-white/70 dark:bg-gray-700 text-black dark:text-white shadow"
      >
        {darkMode ? "☀" : "🌙"}
      </Motion.button>

      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold dark:text-white">
          💰 Finance Dashboard
        </h1>
        <RoleSwitcher />
      </div>

      {/* Export */}
      <div className="space-x-2">
        <button
          onClick={() => exportCSV(transactions)}
          className="px-5 py-1 mr-12 rounded bg-blue-500 text-white"
        >
          Export CSV
        </button>

        <button
          onClick={() => exportJSON(transactions)}
          className="px-5 py-1 rounded bg-green-500 text-white"
        >
          Export JSON
        </button>
      </div>

      {/* Admin Form */}
      {role === "admin" && (
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur p-4 rounded-xl shadow space-y-3">
          <h2 className="font-semibold dark:text-white">Add Transaction</h2>

          <div className="grid md:grid-cols-4 gap-2">
            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
              className="border p-2 rounded dark:bg-gray-700 dark:text-white"
            />

            <input
              placeholder="Category"
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value })
              }
              className="border p-2 rounded dark:bg-gray-700 dark:text-white"
            />

            <select
              value={form.type}
              onChange={(e) =>
                setForm({ ...form, type: e.target.value })
              }
              className="border p-2 rounded dark:bg-gray-700 dark:text-white"
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              className="border p-2 rounded dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add Transaction
          </button>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {[{ title: "Balance", value: balance },
          { title: "Income", value: income },
          { title: "Expenses", value: expense }
        ].map((item, i) => (
          <Motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 + i * 0.2 }}
          >
            <SummaryCard {...item} />
          </Motion.div>
        ))}
      </div>

      {/* Charts */}
      <Motion.div
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur p-4 rounded-xl shadow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <Charts transactions={transactions} />
      </Motion.div>

      {/* Insights */}
      <Insights transactions={transactions} />

      {/* Transactions */}
      <Motion.div
        className="bg-white/80 dark:bg-gray-800/80 backdrop-blur p-4 rounded-xl shadow"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{duration: 1}}
      >
        <h2 className="text-lg font-semibold mb-2 dark:text-white">
          Transactions
        </h2>
        <TransactionTable />
      </Motion.div>
    </div>
    </>
  );
}

export default App;