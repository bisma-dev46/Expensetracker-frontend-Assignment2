import { useState } from 'react';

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

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export default function ExpenseItem({ expense, onDelete, onUpdate }) {
  const [editingField, setEditingField] = useState(null); // 'title' | 'amount' | null
  const [draftValue, setDraftValue] = useState('');

  const handleDelete = () => {
    if (window.confirm(`Delete "${expense.title}"?`)) {
      onDelete(expense.id);
    }
  };

  const startEditing = (field, currentValue) => {
    setEditingField(field);
    setDraftValue(String(currentValue));
  };

  const cancelEditing = () => {
    setEditingField(null);
    setDraftValue('');
  };

  const saveEdit = () => {
    if (!editingField) return;

    const trimmed = draftValue.trim();
    if (editingField === 'title' && !trimmed) {
      cancelEditing();
      return;
    }
    if (editingField === 'amount' && (!trimmed || Number(trimmed) <= 0)) {
      cancelEditing();
      return;
    }

    const newValue = editingField === 'amount' ? Number(trimmed) : trimmed;

    // Only save if something actually changed
    if (newValue !== expense[editingField]) {
      onUpdate(expense.id, { [editingField]: newValue });
    }

    setEditingField(null);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') saveEdit();
    if (event.key === 'Escape') cancelEditing();
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex items-start justify-between gap-4 transition-colors">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap">
          {editingField === 'title' ? (
            <input
              autoFocus
              value={draftValue}
              onChange={(event) => setDraftValue(event.target.value)}
              onBlur={saveEdit}
              onKeyDown={handleKeyDown}
              className="font-bold text-gray-800 dark:text-gray-100 bg-transparent border-b border-indigo-500 focus:outline-none"
            />
          ) : (
            <h3
              onClick={() => startEditing('title', expense.title)}
              title="Click to edit"
              className="font-bold text-gray-800 dark:text-gray-100 cursor-pointer hover:underline decoration-dashed"
            >
              {expense.title}
            </h3>
          )}
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[expense.category] || categoryColors.other}`}>
            {expense.category}
          </span>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{formatDate(expense.date)}</p>
        {expense.description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{expense.description}</p>
        )}
      </div>

      <div className="flex flex-col items-end gap-2">
        {editingField === 'amount' ? (
          <input
            autoFocus
            type="number"
            min="1"
            value={draftValue}
            onChange={(event) => setDraftValue(event.target.value)}
            onBlur={saveEdit}
            onKeyDown={handleKeyDown}
            className="w-24 text-right font-semibold text-gray-800 dark:text-gray-100 bg-transparent border-b border-indigo-500 focus:outline-none"
          />
        ) : (
          <span
            onClick={() => startEditing('amount', expense.amount)}
            title="Click to edit"
            className="font-semibold text-gray-800 dark:text-gray-100 cursor-pointer hover:underline decoration-dashed"
          >
            {formatCurrency(expense.amount)}
          </span>
        )}
        <button
          onClick={handleDelete}
          className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
