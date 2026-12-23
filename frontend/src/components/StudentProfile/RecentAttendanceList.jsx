import {
  formatDate,
  formatWeekday,
  getAttendanceTone,
} from "./studentProfileUtils";

export default function RecentAttendanceList({ records = [] }) {
  return (
    <div className="sp-recent-register">
      <div className="sp-section-subhead">
        <h4>Recent Register</h4>
        <span>{records.length > 0 ? `${records.length} latest entries` : "No entries"}</span>
      </div>

      {records.length === 0 ? (
        <div className="sp-empty-state sp-empty-compact">
          <span className="material-symbols-outlined" aria-hidden="true">
            event_busy
          </span>
          <p>No recent attendance records available for this term.</p>
        </div>
      ) : (
        <ul className="sp-register-list">
          {records.map((record, index) => {
            const tone = getAttendanceTone(record?.status);
            const weekday = formatWeekday(record?.date);

            return (
              <li key={`${record?.date || "unknown"}-${index}`} className="sp-register-row">
                <div className="sp-register-date">
                  <span className="sp-register-day">{weekday || "—"}</span>
                  <time dateTime={record?.date || undefined}>
                    {formatDate(record?.date)}
                  </time>
                  {record?.note && (
                    <span className="sp-register-note">{record.note}</span>
                  )}
                </div>
                <span className={`sp-att-badge sp-att-badge-${tone}`}>
                  {record?.status || "Unknown"}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
