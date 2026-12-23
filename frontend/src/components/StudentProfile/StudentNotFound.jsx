export default function StudentNotFound({ studentId, onBack }) {
  return (
    <div className="sp-page">
      <div className="sp-not-found-card" role="alert">
        <span className="sp-not-found-icon" aria-hidden="true">
          <span className="material-symbols-outlined">person_off</span>
        </span>
        <h2>Student Not Found</h2>
        <p>
          {studentId ? (
            <>
              We could not find a student record matching ID{" "}
              <strong className="sp-mono-code">{studentId}</strong>. The record may
              have been removed or the link may be invalid.
            </>
          ) : (
            "The requested student profile could not be found."
          )}
        </p>
        <button type="button" className="sp-btn sp-btn-primary" onClick={onBack}>
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_back
          </span>
          Return to Students
        </button>
      </div>
    </div>
  );
}
