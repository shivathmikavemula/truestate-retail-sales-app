import React from "react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="card">
      <label className="label" htmlFor="search">
        Search (Name or Phone)
      </label>
      <input
        id="search"
        type="text"
        className="input"
        placeholder="Type customer name or phone..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
