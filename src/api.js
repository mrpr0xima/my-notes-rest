// JSON Server працює окремо від Vite.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function request(path, { method = 'GET', body, signal } = {}) {
  const response = await fetch(`${API_URL}/notes${path}`, {
    method,
    signal,
    ...(body !== undefined && {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  if (response.status === 204) return null;
  return response.json();
}
