import { useState } from "react";
import "./ReportsAnalyticsPage.css";

export function ReportsAnalyticsPage() {
  const [statusMessage, setStatusMessage] = useState("");

  const handleExportCsv = () => {
    setStatusMessage("CSV export will be enabled once report components are connected.");
  };

  const handleExportPdf = () => {
    setStatusMessage("PDF report export will be enabled once report components are connected.");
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

      {/* Analytics Charts Grid (attach chart components here) */}
      <div className="ra-charts-grid" />

      {/* Reports Table Section (attach reports table component here) */}
      <div className="ra-reports-section" />
    </section>
  );
}

export default ReportsAnalyticsPage;
