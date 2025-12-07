import React from "react";

function MultiSelect({ label, value, options = [], onChange }) {
  const handleChange = (e) => {
    const selected = Array.from(e.target.selectedOptions).map((o) => o.value);
    onChange(selected);
  };

  return (
    <div className="field">
      <label className="label">{label}</label>
      <select
        multiple
        className="select"
        value={value}
        onChange={handleChange}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function FiltersPanel({ filters, options, onChange }) {
  const handleChange = (patch) => {
    onChange({ ...filters, ...patch });
  };

  return (
    <div className="card">
      <h2 className="card-title">Filters</h2>

      <MultiSelect
        label="Customer Region"
        value={filters.regions}
        options={options?.regions || []}
        onChange={(val) => handleChange({ regions: val })}
      />

      <MultiSelect
        label="Gender"
        value={filters.genders}
        options={options?.genders || []}
        onChange={(val) => handleChange({ genders: val })}
      />

      <MultiSelect
        label="Product Category"
        value={filters.categories}
        options={options?.categories || []}
        onChange={(val) => handleChange({ categories: val })}
      />

      <MultiSelect
        label="Tags"
        value={filters.tags}
        options={options?.tags || []}
        onChange={(val) => handleChange({ tags: val })}
      />

      <MultiSelect
        label="Payment Method"
        value={filters.paymentMethods}
        options={options?.paymentMethods || []}
        onChange={(val) => handleChange({ paymentMethods: val })}
      />

      <div className="field-inline">
        <div className="field">
          <label className="label">Min Age</label>
          <input
            type="number"
            className="input"
            value={filters.minAge}
            onChange={(e) => handleChange({ minAge: e.target.value })}
          />
        </div>
        <div className="field">
          <label className="label">Max Age</label>
          <input
            type="number"
            className="input"
            value={filters.maxAge}
            onChange={(e) => handleChange({ maxAge: e.target.value })}
          />
        </div>
      </div>

      <div className="field-inline">
        <div className="field">
          <label className="label">Start Date</label>
          <input
            type="date"
            className="input"
            value={filters.startDate}
            onChange={(e) => handleChange({ startDate: e.target.value })}
          />
        </div>
        <div className="field">
          <label className="label">End Date</label>
          <input
            type="date"
            className="input"
            value={filters.endDate}
            onChange={(e) => handleChange({ endDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
