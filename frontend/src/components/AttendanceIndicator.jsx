import "./AttendanceIndicator.css";

/**
 * Reusable attendance percentage + progress bar indicator.
 * Thresholds: >= 90% green (#15803D), 75%–89.9% amber (#D97706), < 75% red (#DC2626).
 */
export function AttendanceIndicator({ percentage, align = "right" }) {
  const isMissing =
    percentage === null || percentage === undefined || percentage === "";
  const numeric = isMissing ? NaN : Number(percentage);

  if (Number.isNaN(numeric)) {
    return (
      <div className={`sis-attendance-indicator is-${align}`}>
        <span className="sis-attendance-na">N/A</span>
      </div>
    );
  }

  const clamped = Math.min(100, Math.max(0, numeric));
  const fillColor =
    clamped >= 90 ? "#15803D" : clamped >= 75 ? "#D97706" : "#DC2626";

  return (
    <div className={`sis-attendance-indicator is-${align}`}>
      <span className="sis-attendance-pct">{clamped.toFixed(1)}%</span>
      <div
        className="sis-attendance-track"
        role="progressbar"
        aria-valuenow={Number(clamped.toFixed(1))}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Attendance ${clamped.toFixed(1)}%`}
      >
        <div
          className="sis-attendance-fill"
          style={{
            width: `${clamped}%`,
            backgroundColor: fillColor,
          }}
        />
      </div>
    </div>
  );
}
