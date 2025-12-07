export function applySearch(rows, search) {
  if (!search) return rows;
  const q = String(search).toLowerCase();

  return rows.filter((r) => {
    const name = String(r["Customer Name"] || "").toLowerCase();
    const phone = String(r["Phone Number"] || "").toLowerCase();
    return name.includes(q) || phone.includes(q);
  });
}
