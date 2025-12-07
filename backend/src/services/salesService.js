import { loadSalesData } from "../utils/dataLoader.js";
import { applySearch } from "../utils/search.js";
import { applyFilters } from "../utils/filters.js";
import { applySorting } from "../utils/sorting.js";
import { applyPagination } from "../utils/pagination.js";

export function getSales({ search, filters, sort, pagination }) {
  let rows = loadSalesData();

  rows = applySearch(rows, search);
  rows = applyFilters(rows, filters);
  rows = applySorting(rows, sort);

  const { data, totalItems, totalPages, currentPage, pageSize } =
    applyPagination(rows, pagination);

  return {
    data,
    meta: {
      totalItems,
      totalPages,
      currentPage,
      pageSize,
    },
  };
}
