import {
  PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, ResponsiveContainer
} from "recharts";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Charts({ transactions }) {
  const { darkMode } = useContext(AppContext);

  const expenses = transactions.filter(t => t.type === "expense");

  const categoryData = Object.values(
    expenses.reduce((acc, curr) => {
      acc[curr.category] = acc[curr.category] || { name: curr.category, value: 0 };
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#3b82f6"];

  return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  {/* PIE */}
  <div className="w-full h-[250px] sm:h-[300px]">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={categoryData}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius="70%"
        >
          {categoryData.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip
          contentStyle={{
            backgroundColor: darkMode ? "#1f2937" : "#fff",
            border: "none"
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  </div>

  {/* LINE */}
  <div className="w-full h-[250px] sm:h-[300px]">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={transactions}>
        <XAxis stroke={darkMode ? "#ccc" : "#333"} dataKey="date" />
        <YAxis stroke={darkMode ? "#ccc" : "#333"} />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="amount"
          stroke={darkMode ? "#22c55e" : "#2563eb"}
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>

</div>
  );
}