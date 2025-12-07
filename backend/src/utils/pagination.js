export function applyPagination(rows, pagination) {
  const pageSize = pagination?.pageSize || 10;
  const page = pagination?.page || 1;

  const totalItems = rows.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);

  const startIndex = (safePage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const data = rows.slice(startIndex, endIndex);

  return {
    data,
    totalItems,
    totalPages,
    currentPage: safePage,
    pageSize,
  };
}
