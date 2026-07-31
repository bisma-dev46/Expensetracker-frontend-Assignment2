import { useState, useEffect } from 'react';
import { getAllExpenses, getStats, createExpense, updateExpense, deleteExpense } from './api/expenseApi';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

const API_BASE = 'http://localhost:3000/api';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    search: '',
    minAmount: '',
    maxAmount: ''
  });

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllExpenses(filters);
      setExpenses(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getStats();
      setStats(response.data);
    } catch (err) {
      setError(err.message);
    }
  };

  // Re-fetch expenses whenever filters change
  useEffect(() => {
    fetchExpenses();
  }, [filters]);

  // Fetch stats once on mount
  useEffect(() => {
    fetchStats();
  }, []);

  const handleCreate = async (data) => {
    try {
      await createExpense(data);
      await fetchExpenses();
      await fetchStats();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      await updateExpense(id, data);
      await fetchExpenses();
      await fetchStats();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      await fetchExpenses();
      await fetchStats();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    window.open(`${API_BASE}/expenses/export`, '_blank');
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        <header className="bg-white dark:bg-gray-800 shadow-sm transition-colors">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">ExpenseTracker</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Track and manage your personal expenses</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleExport}
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
              >
                Export CSV
              </button>
              <button
                onClick={() => setDarkMode(prev => !prev)}
                className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 text-sm font-medium px-4 py-2 rounded-md transition-colors"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ExpenseForm onCreate={handleCreate} />

            <FilterBar filters={filters} onFilterChange={handleFilterChange} />

            {error && (
              <p className="text-sm text-red-600 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded px-3 py-2">
                {error}
              </p>
            )}

            {loading ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">Loading expenses...</p>
            ) : (
              <ExpenseList expenses={expenses} onDelete={handleDelete} onUpdate={handleUpdate} />
            )}
          </div>

          <div className="lg:col-span-1">
            <StatsPanel stats={stats} />
          </div>
        </main>
      </div>
    </div>
  );
}
