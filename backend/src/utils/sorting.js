export function applySorting(rows, sort) {
  const { sortBy = "date", sortOrder = "desc" } = sort || {};
  const order = sortOrder === "asc" ? 1 : -1;

  const sorted = [...rows].sort((a, b) => {
    if (sortBy === "quantity") {
      const av = Number(a["Quantity"]) || 0;
      const bv = Number(b["Quantity"]) || 0;
      return (av - bv) * order;
    }

    if (sortBy === "name") {
      const av = String(a["Customer Name"] || "").toLowerCase();
      const bv = String(b["Customer Name"] || "").toLowerCase();
      if (av < bv) return -1 * order;
      if (av > bv) return 1 * order;
      return 0;
    }

    // default: date (newest first)
    const av = new Date(a["Date"]);
    const bv = new Date(b["Date"]);
    return (av - bv) * order;
  });

  return sorted;
}
