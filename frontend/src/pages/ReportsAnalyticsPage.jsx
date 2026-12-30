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

const ENROLMENT_STATS = [
  { label: "Grade 6–7", count: 324, percent: 68, tone: "primary" },
  { label: "Grade 8–9", count: 318, percent: 66, tone: "primary" },
  { label: "Grade 10–11", count: 446, percent: 92, tone: "info" },
  { label: "Grade 12–13", count: 340, percent: 70, tone: "success" },
];

const GENERATED_REPORTS = [
  {
    id: "rep-1",
    name: "Term 3 Attendance Summary",
    scope: "All Grades (6–13)",
    format: "PDF",
    lastGenerated: "15 Dec 2026",
  },
  {
    id: "rep-2",
    name: "Student Enrolment & Census Register",
    scope: "1,428 Active Students",
    format: "CSV",
    lastGenerated: "14 Dec 2026",
  },
  {
    id: "rep-3",
    name: "GCE O/L Term 3 Performance Analysis",
    scope: "Grades 10 & 11",
    format: "PDF",
    lastGenerated: "12 Dec 2026",
  },
];

function triggerCsvDownload(filename, rows) {
  const csvContent = rows
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ReportsAnalyticsPage() {
  const [statusMessage, setStatusMessage] = useState("");

  const handleExportCsv = () => {
    const rows = [
      ["Category", "Label", "Value"],
      ...MONTHLY_ATTENDANCE_DATA.map((item) => [
        "Monthly Attendance Rate (2026)",
        item.month,
        `${item.rate}%`,
      ]),
      ...ENROLMENT_STATS.map((item) => [
        "Student Enrolment Statistics",
        item.label,
        item.count,
      ]),
    ];
    triggerCsvDownload("annual-analytics-2026.csv", rows);
    setStatusMessage("Exported annual-analytics-2026.csv (preview analytics data).");
  };

  const handleExportPdf = () => {
    setStatusMessage("Opening print / Save as PDF view for the Annual Analytics Report.");
    window.print();
  };

  const handleReportDownload = (report) => {
    if (report.format === "CSV") {
      const rows = [
        ["Grade Band", "Active Students"],
        ...ENROLMENT_STATS.map((item) => [item.label, item.count]),
      ];
      triggerCsvDownload("student-enrolment-census-2026.csv", rows);
      setStatusMessage(`Downloaded "${report.name}" as CSV.`);
    } else {
      setStatusMessage(
        `Prepared "${report.name}" (${report.format}) — connect backend report endpoint for live PDF generation.`
      );
    }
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

        {/* Right Card: Student Enrolment Statistics */}
        <article className="ra-card">
          <div className="ra-card-header">
            <div>
              <h2 className="ra-card-title">Student Enrolment Statistics</h2>
              <p className="ra-card-subtitle">
                Total 1,428 students · 186 new admissions in 2026
              </p>
            </div>
          </div>

          <div className="ra-enrolment-list">
            {ENROLMENT_STATS.map((item) => (
              <div key={item.label} className="ra-enrolment-row">
                <span className="ra-enrolment-label">{item.label}</span>
                <div
                  className="ra-progress-track"
                  role="progressbar"
                  aria-valuenow={item.count}
                  aria-valuemin={0}
                  aria-valuemax={500}
                  aria-label={`${item.label}: ${item.count} students`}
                >
                  <div
                    className={`ra-progress-fill tone-${item.tone}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
                <span className="ra-enrolment-count">{item.count}</span>
              </div>
            ))}
          </div>
        </article>
      </div>

      {/* Generated & Scheduled Reports Table */}
      <article className="ra-card ra-table-card">
        <div className="ra-table-card-header">
          <h2 className="ra-card-title">Generated &amp; Scheduled Reports</h2>
        </div>

        <div className="ra-table-wrap">
          <table className="ra-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Scope</th>
                <th>Format</th>
                <th>Last Generated</th>
                <th className="ra-action-col">Action</th>
              </tr>
            </thead>
            <tbody>
              {GENERATED_REPORTS.map((report) => (
                <tr key={report.id}>
                  <td className="ra-report-name">{report.name}</td>
                  <td>{report.scope}</td>
                  <td>
                    <span className="ra-format-badge">{report.format}</span>
                  </td>
                  <td>{report.lastGenerated}</td>
                  <td className="ra-action-col">
                    <button
                      type="button"
                      className="ra-download-btn"
                      onClick={() => handleReportDownload(report)}
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}

export default ReportsAnalyticsPage;
