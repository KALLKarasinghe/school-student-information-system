import RecentAttendanceList from "./RecentAttendanceList";
import { formatPercentage } from "./studentProfileUtils";

export default function AttendanceSummaryCard({ attendance }) {
  const data = attendance ?? {};
  const term = data.term || "Term 3";
  const present = Number.isFinite(data.present) ? data.present : 0;
  const absent = Number.isFinite(data.absent) ? data.absent : 0;
  const late = Number.isFinite(data.late) ? data.late : 0;
  const excused = Number.isFinite(data.excused) ? data.excused : 0;
  const totalDays = present + absent + late + excused;

  const hasPercentage =
    typeof data.overallPercentage === "number" &&
    !Number.isNaN(data.overallPercentage);
  const clampedPct = hasPercentage
    ? Math.max(0, Math.min(100, data.overallPercentage))
    : 0;
  const healthTone = !hasPercentage
    ? "muted"
    : clampedPct >= 90
      ? "good"
      : clampedPct >= 75
        ? "warn"
        : "low";

  const metrics = [
    { label: "Present", count: present, icon: "check_circle", tone: "present" },
    { label: "Absent", count: absent, icon: "cancel", tone: "absent" },
    { label: "Late", count: late, icon: "schedule", tone: "late" },
    { label: "Excused", count: excused, icon: "verified", tone: "excused" },
  ];

  const recentRecords = Array.isArray(data.recentRecords) ? data.recentRecords : [];

  return (
    <section
      className="sp-card"
      id="attendance"
      aria-labelledby="attendance-summary-heading"
    >
      <div className="sp-card-header sp-card-header-wrap">
        <div className="sp-card-title-group">
          <span className="sp-card-icon sp-icon-emerald" aria-hidden="true">
            <span className="material-symbols-outlined">event_available</span>
          </span>
          <div>
            <h3 id="attendance-summary-heading" className="sp-card-title">
              Attendance – {term}
            </h3>
            <p className="sp-card-subtitle">
              {totalDays > 0
                ? `${totalDays} school days recorded this term`
                : "Attendance tracking summary for current term"}
            </p>
          </div>
        </div>

        <div className="sp-attendance-kpi">
          <span className={`sp-kpi-value sp-kpi-${healthTone}`}>
            {hasPercentage ? `${data.overallPercentage.toFixed(1)}%` : "—"}
          </span>
          <span className="sp-kpi-label">Overall attendance</span>
        </div>
      </div>

      {hasPercentage && (
        <div
          className="sp-progress-track"
          role="progressbar"
          aria-valuenow={clampedPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Overall attendance ${data.overallPercentage.toFixed(1)} percent`}
        >
          <div
            className={`sp-progress-fill sp-progress-${healthTone}`}
            style={{ width: `${clampedPct}%` }}
          />
        </div>
      )}

      <div className="sp-metric-grid">
        {metrics.map((metric) => (
          <div key={metric.label} className={`sp-metric-box sp-metric-${metric.tone}`}>
            <div className="sp-metric-top">
              <span className="sp-metric-label">{metric.label}</span>
              <span className="material-symbols-outlined sp-metric-icon" aria-hidden="true">
                {metric.icon}
              </span>
            </div>
            <div className="sp-metric-bottom">
              <strong className="sp-metric-count">{metric.count}</strong>
              <span className="sp-metric-pct">
                {formatPercentage(metric.count, totalDays)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <RecentAttendanceList records={recentRecords} />
    </section>
  );
}
