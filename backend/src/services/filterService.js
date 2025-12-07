import { loadSalesData } from "../utils/dataLoader.js";

export function buildFilterOptions() {
  const rows = loadSalesData();

  const regions = new Set();
  const genders = new Set();
  const categories = new Set();
  const tags = new Set();
  const paymentMethods = new Set();

  rows.forEach((r) => {
    if (r["Customer Region"]) regions.add(r["Customer Region"]);
    if (r["Gender"]) genders.add(r["Gender"]);
    if (r["Product Category"]) categories.add(r["Product Category"]);
    if (r["Tags"]) {
      const raw = Array.isArray(r["Tags"])
        ? r["Tags"]
        : String(r["Tags"]).split(",");
      raw
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => tags.add(t));
    }
    if (r["Payment Method"]) paymentMethods.add(r["Payment Method"]);
  });

  return {
    regions: Array.from(regions).sort(),
    genders: Array.from(genders).sort(),
    categories: Array.from(categories).sort(),
    tags: Array.from(tags).sort(),
    paymentMethods: Array.from(paymentMethods).sort(),
  };
}
