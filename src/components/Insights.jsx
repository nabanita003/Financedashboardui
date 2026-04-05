export default function Insights({ transactions }) {
  const expenses = transactions.filter((t) => t.type === "expense");

  if (expenses.length === 0) {
    return <p className="text-gray-500 text-center">No insights available</p>;
  }

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
  });

  const topCategory = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];
  const total = expenses.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur p-4 rounded-xl shadow transition-colors duration-300">
      <h2 className="font-bold mb-2 dark:text-white">Insights</h2>

      <div className="space-y-1 text-sm md:text-base">
        <p className="dark:text-gray-300">Top Category: {topCategory[0]}</p>
        <p className="dark:text-gray-300">Total Expenses: ₹{total}</p>
        <p className="text-gray-500">
          You are spending most on {topCategory[0]}
        </p>
      </div>
    </div>
  );
}