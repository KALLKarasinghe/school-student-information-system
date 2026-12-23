import { useEffect, useState } from "react";
import AcademicResultsTable from "./AcademicResultsTable";
import { formatMarksScore, getFullName } from "./studentProfileUtils";

export default function AcademicResultsCard({ results, student }) {
  const [showMarkSheet, setShowMarkSheet] = useState(false);

  useEffect(() => {
    if (!showMarkSheet) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setShowMarkSheet(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showMarkSheet]);

  const data = results ?? {};
  const year = data.year || 2026;
  const term = data.term || "Term 3";
  const subjects = Array.isArray(data.subjects) ? data.subjects : [];
  const hasAverage =
    typeof data.termAverage === "number" && !Number.isNaN(data.termAverage);
  const studentName = getFullName(student);

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      className="sp-card"
      id="results"
      aria-labelledby="academic-results-heading"
    >
      <div className="sp-card-header sp-card-header-wrap">
        <div className="sp-card-title-group">
          <span className="sp-card-icon sp-icon-blue" aria-hidden="true">
            <span className="material-symbols-outlined">workspace_premium</span>
          </span>
          <div>
            <h3 id="academic-results-heading" className="sp-card-title">
              Academic Results – {year} {term}
            </h3>
            <p className="sp-card-subtitle">
              Scale: A (75+), B (65+), C (50+), S (35+), W (&lt;35)
            </p>
          </div>
        </div>

        <button
          type="button"
          className="sp-btn sp-btn-secondary"
          onClick={() => setShowMarkSheet(true)}
          disabled={subjects.length === 0}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            description
          </span>
          Full Mark Sheet
        </button>
      </div>

      <div className="sp-results-summary-strip">
        <div className="sp-summary-pill-card">
          <span className="sp-summary-pill-label">Term Average</span>
          <strong className="sp-summary-pill-value sp-accent-blue">
            {hasAverage ? `${formatMarksScore(data.termAverage)}%` : "—"}
          </strong>
        </div>
        <div className="sp-summary-pill-card">
          <span className="sp-summary-pill-label">Class Rank</span>
          <strong className="sp-summary-pill-value">
            {data.classRank || "—"}
          </strong>
        </div>
        <div className="sp-summary-pill-card">
          <span className="sp-summary-pill-label">Subjects Graded</span>
          <strong className="sp-summary-pill-value">
            {subjects.length > 0 ? subjects.length : "—"}
          </strong>
        </div>
      </div>

      <AcademicResultsTable subjects={subjects} />

      {showMarkSheet && (
        <div
          className="sp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mark-sheet-title"
          onClick={() => setShowMarkSheet(false)}
        >
          <div className="sp-modal" onClick={(event) => event.stopPropagation()}>
            <div className="sp-modal-header">
              <div>
                <h4 id="mark-sheet-title" className="sp-modal-title">
                  Full Mark Sheet — {year} {term}
                </h4>
                <p className="sp-modal-subtitle">
                  {studentName} ·{" "}
                  <span className="sp-mono-code">
                    {student?.admissionNumber || "N/A"}
                  </span>{" "}
                  · {student?.grade || "Grade N/A"} {student?.className || ""}
                </p>
              </div>
              <button
                type="button"
                className="sp-icon-btn"
                onClick={() => setShowMarkSheet(false)}
                aria-label="Close mark sheet"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="sp-modal-body">
              <div className="sp-modal-kpis">
                <div>
                  <span>Term Average</span>
                  <strong>{hasAverage ? `${formatMarksScore(data.termAverage)}%` : "—"}</strong>
                </div>
                <div>
                  <span>Class Rank</span>
                  <strong>{data.classRank || "—"}</strong>
                </div>
                <div>
                  <span>Class Teacher</span>
                  <strong>{student?.classTeacher || "Not assigned"}</strong>
                </div>
              </div>
              <AcademicResultsTable subjects={subjects} />
            </div>

            <div className="sp-modal-footer">
              <button
                type="button"
                className="sp-btn sp-btn-secondary"
                onClick={() => setShowMarkSheet(false)}
              >
                Close
              </button>
              <button
                type="button"
                className="sp-btn sp-btn-primary"
                onClick={handlePrint}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  print
                </span>
                Print Mark Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
