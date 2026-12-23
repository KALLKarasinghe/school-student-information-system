import { Link } from "react-router-dom";
import {
  formatDate,
  formatMarksScore,
  getFullName,
  getInitials,
  getStatusVariant,
} from "./studentProfileUtils";

export default function StudentProfileHeader({ student, editHref }) {
  const fullName = getFullName(student);
  const initials = getInitials(student);
  const statusLabel = student?.status || "Unknown";
  const statusVariant = getStatusVariant(statusLabel);

  const gradeLabel = student?.grade && student?.className
    ? `${student.grade} (${student.className})`
    : student?.grade || student?.className || "Not assigned";

  const mediumLabel = student?.medium ? `${student.medium} Medium` : "Medium N/A";
  const attendanceTerm = student?.attendance?.term || "Term 3";
  const attendancePct = student?.attendance?.overallPercentage;
  const resultsTerm = student?.academicResults?.term || "Term 3";
  const termAverage = student?.academicResults?.termAverage;
  const classRank = student?.academicResults?.classRank || "—";

  return (
    <section className="sp-hero-card" aria-label="Student summary">
      <div className="sp-hero-main">
        <div className="sp-hero-identity">
          <div className="sp-avatar" aria-hidden="true">
            {initials}
          </div>
          <div className="sp-hero-text">
            <div className="sp-hero-name-row">
              <h2 className="sp-hero-name">{fullName}</h2>
              <span className={`sp-status-badge sp-status-badge-${statusVariant}`}>
                <span className="sp-status-dot" aria-hidden="true" />
                {statusLabel}
              </span>
            </div>
            <p className="sp-hero-meta">
              <span className="sp-mono-code">
                {student?.admissionNumber || "Admission No. N/A"}
              </span>
              <span className="sp-meta-sep" aria-hidden="true">·</span>
              <span>{gradeLabel}</span>
              <span className="sp-meta-sep" aria-hidden="true">·</span>
              <span>{mediumLabel}</span>
            </p>
          </div>
        </div>

        <div className="sp-hero-actions">
          <a className="sp-btn sp-btn-secondary" href="#attendance">
            <span className="material-symbols-outlined" aria-hidden="true">
              event_available
            </span>
            Attendance
          </a>
          <a className="sp-btn sp-btn-secondary" href="#results">
            <span className="material-symbols-outlined" aria-hidden="true">
              workspace_premium
            </span>
            Results
          </a>
          <Link className="sp-btn sp-btn-primary" to={editHref}>
            <span className="material-symbols-outlined" aria-hidden="true">
              edit
            </span>
            Edit Profile
          </Link>
        </div>
      </div>

      <div className="sp-hero-stats" role="list" aria-label="Key academic and attendance metrics">
        <div className="sp-hero-stat" role="listitem">
          <span className="sp-hero-stat-label">Attendance ({attendanceTerm})</span>
          <strong className="sp-hero-stat-value">
            {typeof attendancePct === "number" ? `${attendancePct.toFixed(1)}%` : "—"}
          </strong>
        </div>
        <div className="sp-hero-stat" role="listitem">
          <span className="sp-hero-stat-label">{resultsTerm} Average</span>
          <strong className="sp-hero-stat-value">
            {typeof termAverage === "number" ? `${formatMarksScore(termAverage)}%` : "—"}
          </strong>
        </div>
        <div className="sp-hero-stat" role="listitem">
          <span className="sp-hero-stat-label">Class Rank</span>
          <strong className="sp-hero-stat-value">{classRank}</strong>
        </div>
        <div className="sp-hero-stat" role="listitem">
          <span className="sp-hero-stat-label">Admitted</span>
          <strong className="sp-hero-stat-value">{formatDate(student?.admissionDate)}</strong>
        </div>
      </div>
    </section>
  );
}
