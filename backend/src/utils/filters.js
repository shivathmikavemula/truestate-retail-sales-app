function inListOrEmpty(value, list) {
  if (!list || list.length === 0) return true;
  return list.includes(value);
}

export function applyFilters(rows, filters) {
  const {
    regions = [],
    genders = [],
    categories = [],
    tags = [],
    paymentMethods = [],
    minAge,
    maxAge,
    startDate,
    endDate,
  } = filters || {};

  const start = startDate ? new Date(startDate) : null;
  const end = endDate ? new Date(endDate) : null;

  return rows.filter((r) => {
    if (!inListOrEmpty(r["Customer Region"], regions)) return false;
    if (!inListOrEmpty(r["Gender"], genders)) return false;
    if (!inListOrEmpty(r["Product Category"], categories)) return false;
    if (!inListOrEmpty(r["Payment Method"], paymentMethods)) return false;

    const age = Number(r["Age"]);
    if (minAge !== undefined && !Number.isNaN(age) && age < minAge) return false;
    if (maxAge !== undefined && !Number.isNaN(age) && age > maxAge) return false;

    if (tags && tags.length > 0) {
      const rawTags = Array.isArray(r["Tags"])
        ? r["Tags"]
        : String(r["Tags"] || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
      const hasAll = tags.every((tag) => rawTags.includes(tag));
      if (!hasAll) return false;
    }

    if (start || end) {
      const date = new Date(r["Date"]);
      if (start && date < start) return false;
      if (end && date > end) return false;
    }

    return true;
  });
}
