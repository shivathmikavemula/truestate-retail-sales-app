# Architecture

## Backend Architecture

- **Framework**: Node.js + Express
- **Entry Point**: `backend/src/index.js`
- **Key Modules**:
  - `routes/` — Defines HTTP routes for `/api/sales` and `/api/filters`.
  - `controllers/` — Parses HTTP requests and calls services.
  - `services/` — Contains business logic for searching, filtering, sorting, and pagination.
  - `utils/` — Reusable helper modules (data loading, filter logic, sorting, pagination).
  - `data/` — Holds `sales_data.json` (dataset in JSON form).

The backend loads the dataset into memory once and then applies search, filters, sorting, and pagination on every request. Pagination is done server-side (10 items per page).

## Frontend Architecture

- **Framework**: React (Vite)
- **Entry Point**: `frontend/src/main.jsx`
- **App Component**: `frontend/src/App.jsx`
- **Key Modules**:
  - `components/` — Reusable UI components:
    - `SearchBar` — Search input for customer name / phone.
    - `FiltersPanel` — Multi-select and range filters.
    - `SortDropdown` — Sorting controls.
    - `TransactionsTable` — Data table view.
    - `PaginationControls` — Next / Previous pagination.
  - `services/api.js` — Wrapper for calling backend APIs.
  - `utils/queryString.js` — Builds query string from state.

The main `App` component owns all state (search, filters, sorting, pagination) and passes props down to child components.

## Data Flow

1. User interacts with **SearchBar**, **FiltersPanel**, or **SortDropdown**.
2. `App` updates its local state (search text, filter values, sort options).
3. A `useEffect` hook in `App` reacts to state changes and:
   - Builds a query string (using `buildQueryString`).
   - Calls `fetchSales` from `services/api.js`.
4. The backend receives the request at `/api/sales`, and:
   - Loads the dataset using `utils/dataLoader.js`.
   - Applies search (`utils/search.js`).
   - Applies filters (`utils/filters.js`).
   - Applies sorting (`utils/sorting.js`).
   - Applies pagination (`utils/pagination.js`).
5. Backend returns `{ data, meta }` to the frontend.
6. `App` renders the rows using `TransactionsTable` and pagination controls using `PaginationControls`.

Filter options (regions, genders, categories, tags, payment methods) are loaded from `/api/filters` once when the app mounts.

## Folder Structure Summary

- `backend/`
  - `src/index.js` — Express bootstrap.
  - `src/routes/` — Route definitions.
  - `src/controllers/` — Request handling and validation.
  - `src/services/` — Business logic.
  - `src/utils/` — Shared helpers.
  - `src/data/` — Dataset JSON.
- `frontend/`
  - `src/App.jsx` — Root page.
  - `src/components/` — Reusable UI components.
  - `src/services/api.js` — HTTP client functions.
  - `src/utils/queryString.js` — Query builders.
  - `src/styles/global.css` — Global styles.

## Module Responsibilities

- **Backend**
  - `salesService` — Orchestrates search, filters, sorting, pagination.
  - `filterService` — Builds distinct filter options.
  - `dataLoader` — Loads and caches dataset.
  - `filters` — Implements multi-select and range filters.
  - `search` — Implements case-insensitive name / phone search.
  - `sorting` — Implements date / quantity / customer name sorting.
  - `pagination` — Implements 10-per-page pagination.

- **Frontend**
  - `App` — Holds main state and orchestrates data fetching.
  - `SearchBar` — Updates search term.
  - `FiltersPanel` — Updates filters.
  - `SortDropdown` — Updates sort key and order.
  - `TransactionsTable` — Renders a table view of transactions.
  - `PaginationControls` — Navigates between pages while keeping state.
