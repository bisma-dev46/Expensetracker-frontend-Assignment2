const categoryColors = {
  food: 'bg-green-100 text-green-800',
  transport: 'bg-blue-100 text-blue-800',
  shopping: 'bg-purple-100 text-purple-800',
  utilities: 'bg-yellow-100 text-yellow-800',
  health: 'bg-red-100 text-red-800',
  other: 'bg-gray-100 text-gray-800'
};

function formatCurrency(amount) {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}

export default function StatsPanel({ stats }) {
  if (!stats) return null;

  const categoryEntries = Object.entries(stats.byCategory || {});

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4 transition-colors">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Overview</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-md p-4">
          <p className="text-xs text-indigo-600 font-medium">Total Expenses</p>
          <p className="text-2xl font-bold text-indigo-900 dark:text-indigo-200">{stats.totalExpenses}</p>
        </div>
        <div className="bg-indigo-50 dark:bg-indigo-900/30 rounded-md p-4">
          <p className="text-xs text-indigo-600 font-medium">Total Amount</p>
          <p className="text-2xl font-bold text-indigo-900 dark:text-indigo-200">{formatCurrency(stats.totalAmount)}</p>
        </div>
      </div>

      {categoryEntries.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">By Category</p>
          <div className="space-y-2">
            {categoryEntries.map(([category, info]) => (
              <div key={category} className="flex items-center justify-between text-sm">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[category] || categoryColors.other}`}>
                  {category} ({info.count})
                </span>
                <span className="text-gray-700 dark:text-gray-300 font-medium">{formatCurrency(info.total)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.highestExpense && (
        <div className="text-sm text-gray-600 dark:text-gray-400 border-t dark:border-gray-700 pt-3">
          <p>Highest: <span className="font-medium">{stats.highestExpense.title}</span> — {formatCurrency(stats.highestExpense.amount)}</p>
          <p>Lowest: <span className="font-medium">{stats.lowestExpense.title}</span> — {formatCurrency(stats.lowestExpense.amount)}</p>
        </div>
      )}
    </div>
  );
}
