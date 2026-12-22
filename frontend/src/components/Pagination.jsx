import { PAGE_SIZE_OPTIONS } from "../utils/constants";
import "./Pagination.css";

/**
 * Generates compact page number list with ellipsis for larger page counts.
 */
function buildPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const pages = [1];
  if (current > 3) pages.push("...");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }

  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}

/**
 * Reusable pagination footer displaying range summary, page buttons, and page-size selector.
 */
export function Pagination({
  page,
  totalPages,
  totalItems,
  startItem,
  endItem,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) {
  const pageNumbers = buildPageNumbers(page, totalPages);

  return (
    <div className="sis-pagination-bar">
      <div className="sis-pagination-summary">
        Showing <strong>{startItem}</strong>–<strong>{endItem}</strong> of{" "}
        <strong>{totalItems}</strong>{" "}
        {totalItems === 1 ? "student" : "students"}
      </div>

      <div className="sis-pagination-controls">
        {onPageSizeChange && (
          <label className="sis-page-size-label">
            <span>Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="sis-page-size-select"
              aria-label="Rows per page"
            >
              {PAGE_SIZE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>
        )}

        <div className="sis-page-buttons" role="navigation" aria-label="Pagination">
          <button
            type="button"
            className="sis-page-btn"
            disabled={page <= 1 || totalItems === 0}
            onClick={() => onPageChange(page - 1)}
          >
            <span className="material-symbols-outlined">chevron_left</span>
            <span>Previous</span>
          </button>

          {totalItems > 0 &&
            pageNumbers.map((item, index) =>
              item === "..." ? (
                <span key={`ellipsis-${index}`} className="sis-page-ellipsis">
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  className={`sis-page-num ${item === page ? "is-active" : ""}`}
                  onClick={() => onPageChange(item)}
                  aria-current={item === page ? "page" : undefined}
                >
                  {item}
                </button>
              )
            )}

          <button
            type="button"
            className="sis-page-btn"
            disabled={page >= totalPages || totalItems === 0}
            onClick={() => onPageChange(page + 1)}
          >
            <span>Next</span>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
