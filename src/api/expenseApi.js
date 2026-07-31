const API_BASE = 'http://localhost:3000/api';

// Builds a query string from a filters object, skipping empty values
function buildQueryString(filters = {}) {
  const params = Object.entries(filters).filter(([key, value]) => value !== '' && value != null);
  if (params.length === 0) return '';
  const query = new URLSearchParams(Object.fromEntries(params));
  return `?${query.toString()}`;
}

export async function getAllExpenses(filters = {}) {
  const queryString = buildQueryString(filters);
  const response = await fetch(`${API_BASE}/expenses${queryString}`);
  if (!response.ok) throw new Error('Failed to fetch expenses');
  return response.json();
}

export async function getStats() {
  const response = await fetch(`${API_BASE}/expenses/stats`);
  if (!response.ok) throw new Error('Failed to fetch stats');
  return response.json();
}

export async function createExpense(data) {
  const response = await fetch(`${API_BASE}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const errorBody = await response.json();
    throw new Error(errorBody.message || 'Failed to create expense');
  }
  return response.json();
}

export async function updateExpense(id, data) {
  const response = await fetch(`${API_BASE}/expenses/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error('Failed to update expense');
  return response.json();
}

export async function deleteExpense(id) {
  const response = await fetch(`${API_BASE}/expenses/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Failed to delete expense');
  return response.json();
}
