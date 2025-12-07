import React from "react";

export default function SortDropdown({ sort, onChange }) {
  const handleSortByChange = (e) => {
    onChange({ ...sort, sortBy: e.target.value });
  };

  const handleOrderChange = (e) => {
    onChange({ ...sort, sortOrder: e.target.value });
  };

  return (
    <div className="card inline">
      <div className="field">
        <label className="label">Sort By</label>
        <select
          value={sort.sortBy}
          onChange={handleSortByChange}
          className="select"
        >
          <option value="date">Date (Newest First)</option>
          <option value="quantity">Quantity</option>
          <option value="name">Customer Name (A–Z)</option>
        </select>
      </div>
      <div className="field">
        <label className="label">Order</label>
        <select
          value={sort.sortOrder}
          onChange={handleOrderChange}
          className="select"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>
    </div>
  );
}
