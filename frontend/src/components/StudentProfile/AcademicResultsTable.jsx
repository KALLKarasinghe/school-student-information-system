import { getGradeVariant } from "./studentProfileUtils";

export default function AcademicResultsTable({ subjects = [] }) {
  if (subjects.length === 0) {
    return (
      <div className="sp-empty-state sp-empty-compact">
        <span className="material-symbols-outlined" aria-hidden="true">
          assignment
        </span>
        <p>No academic results have been published for this term yet.</p>
      </div>
    );
  }

  return (
    <div className="sp-table-container">
      <table className="sp-results-table">
        <thead>
          <tr>
            <th scope="col">Subject</th>
            <th scope="col" className="sp-col-marks">
              Marks (/100)
            </th>
            <th scope="col" className="sp-col-grade">
              Grade
            </th>
            <th scope="col">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((row, index) => {
            const marks =
              typeof row?.marks === "number" && !Number.isNaN(row.marks)
                ? Math.max(0, Math.min(100, row.marks))
                : null;
            const grade = (row?.grade || "—").toUpperCase();
            const gradeVariant = getGradeVariant(grade);

            return (
              <tr key={`${row?.subject || "subject"}-${index}`}>
                <td data-label="Subject" className="sp-td-subject">
                  {row?.subject || "Untitled Subject"}
                </td>
                <td data-label="Marks (/100)" className="sp-td-marks">
                  <div className="sp-marks-cell">
                    <span className="sp-marks-num">
                      {marks !== null ? marks : "—"}
                    </span>
                    {marks !== null && (
                      <span className="sp-mini-bar" aria-hidden="true">
                        <span
                          className={`sp-mini-bar-fill sp-grade-bar-${gradeVariant}`}
                          style={{ width: `${marks}%` }}
                        />
                      </span>
                    )}
                  </div>
                </td>
                <td data-label="Grade" className="sp-td-grade">
                  <span
                    className={`sp-grade-badge sp-grade-${gradeVariant}`}
                    aria-label={`Grade ${grade}`}
                  >
                    {grade}
                  </span>
                </td>
                <td data-label="Remarks" className="sp-td-remarks">
                  {row?.remarks || "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
