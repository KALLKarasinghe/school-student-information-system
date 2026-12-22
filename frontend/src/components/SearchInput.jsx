import "./SearchInput.css";

/**
 * Reusable search input with leading search icon and clear button.
 */
export function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  ariaLabel = "Search",
}) {
  return (
    <div className="sis-search-wrapper">
      <span
        className="material-symbols-outlined sis-search-icon"
        aria-hidden="true"
      >
        search
      </span>
      <input
        type="text"
        className="sis-search-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
      />
      {value && (
        <button
          type="button"
          className="sis-search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
          title="Clear search"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      )}
    </div>
  );
}
