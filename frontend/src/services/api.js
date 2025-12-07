const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export async function fetchSales(queryString) {
  const res = await fetch(`${API_BASE}/sales?${queryString}`);
  if (!res.ok) {
    throw new Error("Failed to fetch sales");
  }
  return res.json();
}

export async function fetchFilters() {
  const res = await fetch(`${API_BASE}/filters`);
  if (!res.ok) {
    throw new Error("Failed to fetch filters");
  }
  return res.json();
}
