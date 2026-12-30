import { useState } from "react";
import "./ReportsAnalyticsPage.css";

const MONTHLY_ATTENDANCE_DATA = [
  { month: "Jul", rate: 92, highlight: false },
  { month: "Aug", rate: 94, highlight: false },
  { month: "Sep", rate: 91, highlight: false },
  { month: "Oct", rate: 95, highlight: false },
  { month: "Nov", rate: 94, highlight: false },
  { month: "Dec", rate: 95, highlight: true },
];

export function ReportsAnalyticsPage() {
  const [statusMessage, setStatusMessage] = useState("");

  const handleExportCsv = () => {
    setStatusMessage("CSV export will be enabled once all report components are connected.");
  };

  const handleExportPdf = () => {
    setStatusMessage("PDF report export will be enabled once all report components are connected.");
  };

  return (
    <section className="ra-page">
      {/* Page Header */}
      <header className="ra-header">
        <div>
          <h1 className="ra-title">Annual Attendance &amp; Enrolment Analytics</h1>
          <p className="ra-subtitle">
            Academic Year 2026 institutional performance and exportable registers
          </p>
        </div>

        <div className="ra-header-actions">
          <button
            type="button"
            className="ra-btn ra-btn-secondary"
            onClick={handleExportCsv}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              table_view
            </span>
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            className="ra-btn ra-btn-primary"
            onClick={handleExportPdf}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              picture_as_pdf
            </span>
            <span>Export PDF Report</span>
          </button>
        </div>
      </header>

      {statusMessage && (
        <div className="ra-toast" role="status">
          <span>{statusMessage}</span>
          <button
            type="button"
            className="ra-toast-close"
            onClick={() => setStatusMessage("")}
            aria-label="Dismiss message"
          >
            &times;
          </button>
        </div>
      )}

      {/* Analytics Charts Grid (Monthly Attendance Rate in left slot only) */}
      <div className="ra-charts-grid">
        <article className="ra-card">
          <div className="ra-card-header">
            <div>
              <h2 className="ra-card-title">Monthly Attendance Rate (2026)</h2>
              <p className="ra-card-subtitle">School-wide average: 93.6%</p>
            </div>
            <span className="ra-yoy-badge">+1.4% YoY</span>
          </div>

          <div
            className="ra-bar-chart"
            role="img"
            aria-label="Monthly attendance rate chart from July to December 2026"
          >
            {MONTHLY_ATTENDANCE_DATA.map((item) => {
              const barHeight = Math.round(((item.rate - 60) / 40) * 100);
              return (
                <div
                  key={item.month}
                  className={`ra-bar-col ${item.highlight ? "is-highlight" : ""}`}
                >
                  <span className="ra-bar-value">{item.rate}%</span>
                  <div className="ra-bar-track">
                    <div
                      className="ra-bar-fill"
                      style={{ height: `${Math.max(barHeight, 25)}%` }}
                    />
                  </div>
                  <span className="ra-bar-label">{item.month}</span>
                </div>
              );
            })}
          </div>
          <div className="ra-bar-baseline" aria-hidden="true" />
        </article>
      </div>
    </section>
  );
}

export default ReportsAnalyticsPage;
