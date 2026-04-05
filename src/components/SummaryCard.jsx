export default function SummaryCard({ title, value }) {
  return (
    <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md 
    shadow-lg rounded-2xl p-4 md:p-5 border border-gray-200 dark:border-gray-700 
    transition-all duration-300 hover:shadow-2xl">
      
      <p className="text-xs md:text-sm text-gray-500 dark:text-gray-300">{title}</p>
      <h2 className="text-xl md:text-2xl font-bold mt-1 dark:text-white">₹{value}</h2>
    </div>
  );
}