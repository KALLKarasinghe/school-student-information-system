import "./DataTable.css";

/**
 * Reusable, responsive, sortable DataTable component.
 * Columns define: { key, label, sortable, align, render }.
 */
export function DataTable({
  columns,
  rows,
  rowKey = (row) => row.id,
  sortConfig,
  onSort,
  loading = false,
  emptyState = null,
}) {
  if (loading) {
    return (
      <div className="sis-table-state" role="status" aria-live="polite">
        <div className="sis-spinner" aria-hidden="true" />
        <p>Loading student records...</p>
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return emptyState || (
      <div className="sis-table-state">
        <span className="material-symbols-outlined sis-empty-icon">
          person_search
        </span>
        <p>No matching records found.</p>
      </div>
    );
  }

  return (
    <div className="sis-table-scroll">
      <table className="sis-data-table">
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortConfig?.key === col.key;
              const ariaSort = col.sortable
                ? isSorted
                  ? sortConfig.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
                : undefined;

              return (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={ariaSort}
                  className={col.align === "right" ? "is-right" : ""}
                >
                  {col.sortable && onSort ? (
                    <button
                      type="button"
                      className={`sis-sort-btn ${isSorted ? "is-sorted" : ""}`}
                      onClick={() => onSort(col.key)}
                    >
                      <span>{col.label}</span>
                      <span
                        className="material-symbols-outlined sis-sort-icon"
                        aria-hidden="true"
                      >
                        {isSorted
                          ? sortConfig.direction === "asc"
                            ? "arrow_upward"
                            : "arrow_downward"
                          : "unfold_more"}
                      </span>
                    </button>
                  ) : (
                    <span className="sis-th-label">{col.label}</span>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={col.align === "right" ? "is-right" : ""}
                >
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
