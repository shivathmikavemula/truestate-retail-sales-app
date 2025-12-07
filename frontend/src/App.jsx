import React, { useEffect, useState } from "react";
import { fetchSales, fetchFilters } from "./services/api";
import { buildQueryString } from "./utils/queryString";
import SearchBar from "./components/SearchBar";
import FiltersPanel from "./components/FiltersPanel";
import SortDropdown from "./components/SortDropdown";
import TransactionsTable from "./components/TransactionsTable";
import PaginationControls from "./components/PaginationControls";

const PAGE_SIZE = 10;

export default function App() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    regions: [],
    genders: [],
    categories: [],
    tags: [],
    paymentMethods: [],
    minAge: "",
    maxAge: "",
    startDate: "",
    endDate: "",
  });
  const [sort, setSort] = useState({ sortBy: "date", sortOrder: "desc" });
  const [page, setPage] = useState(1);

  const [rows, setRows] = useState([]);
  const [meta, setMeta] = useState(null);
  const [filterOptions, setFilterOptions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load filter options once
  useEffect(() => {
    fetchFilters()
      .then((options) => setFilterOptions(options))
      .catch((err) => console.error(err));
  }, []);

  // Load sales whenever state changes
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError("");

        const query = buildQueryString({
          search,
          ...filters,
          sortBy: sort.sortBy,
          sortOrder: sort.sortOrder,
          page,
          pageSize: PAGE_SIZE,
        });

        const res = await fetchSales(query);
        setRows(res.data);
        setMeta(res.meta);
      } catch (err) {
        console.error(err);
        setError("Failed to load sales data");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [search, filters, sort, page]);

  const handleFilterChange = (nextFilters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const handleSortChange = (nextSort) => {
    setSort(nextSort);
    setPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  const hasNoResults = !loading && meta && meta.totalItems === 0;

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Retail Sales Management</h1>
      </header>

      <main className="app-main">
        <aside className="sidebar">
          <SearchBar value={search} onChange={handleSearchChange} />
          <FiltersPanel
            filters={filters}
            options={filterOptions}
            onChange={handleFilterChange}
          />
        </aside>

        <section className="content">
          <div className="content-header">
            <SortDropdown sort={sort} onChange={handleSortChange} />
          </div>

          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}
          {hasNoResults && <p>No results found. Try adjusting search or filters.</p>}

          {!loading && !hasNoResults && (
            <>
              <TransactionsTable rows={rows} />
              {meta && (
                <PaginationControls
                  currentPage={meta.currentPage}
                  totalPages={meta.totalPages}
                  onPageChange={setPage}
                />
              )}
            </>
          )}
        </section>
      </main>
    </div>
  );
}
