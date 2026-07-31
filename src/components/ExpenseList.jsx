import ExpenseItem from './ExpenseItem';

export default function ExpenseList({ expenses, onDelete, onUpdate }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8 text-center text-gray-500 dark:text-gray-400">
        No expenses found. Add one above to get started.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenses.map(expense => (
        <ExpenseItem key={expense.id} expense={expense} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  );
}
