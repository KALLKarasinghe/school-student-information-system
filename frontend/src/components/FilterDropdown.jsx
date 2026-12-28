import "./FilterDropdown.css";

/**
 * Reusable accessible select dropdown for directory filtering.
 */
export function FilterDropdown({
  id,
  label,
  value,
  options,
  onChange,
}) {
  return (
    <div className="sis-filter-dropdown">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        className="sis-filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
      >
        {options.map((option) => {
          const optValue = typeof option === "object" ? option.value : option;
          const optLabel = typeof option === "object" ? option.label : option;
          return (
            <option key={optValue} value={optValue}>
              {optLabel}
            </option>
          );
        })}
      </select>
      <span
        className="material-symbols-outlined sis-filter-chevron"
        aria-hidden="true"
      >
        expand_more
      </span>
    </div>
  );
}
