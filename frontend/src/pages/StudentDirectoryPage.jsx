import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { DataTable } from "../components/DataTable";
import { FilterDropdown } from "../components/FilterDropdown";
import { Pagination } from "../components/Pagination";
import { SearchInput } from "../components/SearchInput";
import { StatusBadge } from "../components/StatusBadge";
import { StudentAvatar } from "../components/StudentAvatar";
import { useStudents } from "../hooks/useStudents";
import { GRADE_OPTIONS, STATUS_OPTIONS } from "../utils/constants";
import {
  formatAttendance,
  getAttendanceLevel,
} from "../utils/studentFormatters";
import "./StudentDirectoryPage.css";

/**
 * Student Directory page ("All Enrolled Students").
 * Integrates search, multi-filter, sortable 7-column table, pagination,
 * and navigation to Student Profile and Add/Edit Student forms.
 */
export function StudentDirectoryPage() {
  const navigate = useNavigate();
  const {
    paginatedStudents,
    pagination,
    loading,
    error,
    search,
    grade,
    status,
    sortConfig,
    totalCount,
    totalActiveCount,
    filteredCount,
    setSearch,
    setGrade,
    setStatus,
    setPage,
    setPageSize,
    toggleSort,
    resetFilters,
    reload,
  } = useStudents();

  const hasActiveFilters =
    search.trim() !== "" ||
    grade !== "All Grades" ||
    status !== "All Statuses";

  const columns = useMemo(
    () => [
      {
        key: "admissionNo",
        label: "Admission No",
        sortable: true,
        render: (student) => (
          <span className="sis-admission-code">{student.admissionNo}</span>
        ),
      },
      {
        key: "fullName",
        label: "Student Name",
        sortable: true,
        render: (student) => (
          <div className="sis-student-cell">
            <StudentAvatar name={student.fullName} size="md" />
            <div className="sis-student-name-group">
              <button
                type="button"
                className="sis-student-name-link"
                onClick={() => navigate(`/students/${student.id}`)}
              >
                {student.fullName}
              </button>
              {student.gender && (
                <span className="sis-student-meta">{student.gender}</span>
              )}
            </div>
          </div>
        ),
      },
      {
        key: "gradeClass",
        label: "Grade & Class",
        sortable: true,
        render: (student) => (
          <span className="sis-grade-class">{student.gradeClassLabel}</span>
        ),
      },
      {
        key: "guardianContact",
        label: "Guardian Contact",
        sortable: false,
        render: (student) => (
          <div className="sis-guardian-cell">
            <span className="sis-guardian-name">
              {student.guardian.displayName}
            </span>
            <span className="sis-guardian-phone">
              {student.guardian.displayPhone}
            </span>
          </div>
        ),
      },
      {
        key: "attendancePercentage",
        label: "Attendance",
        sortable: true,
        align: "right",
        render: (student) => {
          const level = getAttendanceLevel(student.attendancePercentage);
          const formatted = formatAttendance(student.attendancePercentage);
          const width =
            student.attendancePercentage !== null &&
            student.attendancePercentage !== undefined
              ? `${Math.max(0, Math.min(100, student.attendancePercentage))}%`
              : "0%";

          return (
            <div className="sis-attendance-cell is-right">
              <div className="sis-attendance-row">
                <span className={`sis-attendance-value is-${level}`}>
                  {formatted}
                </span>
              </div>
              {level !== "unknown" && (
                <div className="sis-attendance-track" aria-hidden="true">
                  <div
                    className={`sis-attendance-fill is-${level}`}
                    style={{ width }}
                  />
                </div>
              )}
            </div>
          );
        },
      },
      {
        key: "status",
        label: "Status",
        sortable: true,
        render: (student) => <StatusBadge status={student.status} />,
      },
      {
        key: "actions",
        label: "Actions",
        sortable: false,
        align: "right",
        render: (student) => (
          <div className="sis-row-actions">
            <button
              type="button"
              className="sis-action-btn"
              onClick={() => navigate(`/students/${student.id}`)}
              aria-label={`View ${student.fullName}`}
            >
              <span className="material-symbols-outlined">visibility</span>
              <span>View</span>
            </button>
            <button
              type="button"
              className="sis-action-btn"
              onClick={() => navigate(`/students/${student.id}/edit`)}
              aria-label={`Edit ${student.fullName}`}
            >
              <span className="material-symbols-outlined">edit</span>
              <span>Edit</span>
            </button>
          </div>
        ),
      },
    ],
    [navigate]
  );

  return (
    <section className="sis-directory-page">
      {/* Page Header */}
      <header className="sis-page-header">
        <div>
          <h1 className="sis-page-title">All Enrolled Students</h1>
          <p className="sis-page-subtitle">
            <span className="sis-kpi-highlight">{totalActiveCount}</span> active
            student records across Grades 6 to 13 ({totalCount} total)
            {hasActiveFilters && (
              <span className="sis-filtered-badge">
                {" "}
                · {filteredCount} matching current filters
              </span>
            )}
          </p>
        </div>

        <button
          type="button"
          className="sis-btn-primary"
          onClick={() => navigate("/students/new")}
        >
          <span className="material-symbols-outlined">person_add</span>
          <span>Add Student</span>
        </button>
      </header>

      {/* Filter Bar Card */}
      <div className="sis-filter-card">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search by student name, admission no, or guardian..."
          ariaLabel="Search students by name, admission number, or guardian"
        />

        <div className="sis-filter-group">
          <FilterDropdown
            id="grade-filter"
            label="Filter by Grade"
            value={grade}
            options={GRADE_OPTIONS}
            onChange={setGrade}
          />
          <FilterDropdown
            id="status-filter"
            label="Filter by Status"
            value={status}
            options={STATUS_OPTIONS}
            onChange={setStatus}
          />

          {hasActiveFilters && (
            <button
              type="button"
              className="sis-btn-ghost"
              onClick={resetFilters}
            >
              <span className="material-symbols-outlined">filter_alt_off</span>
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="sis-error-banner" role="alert">
          <div className="sis-error-content">
            <span className="material-symbols-outlined">error</span>
            <span>{error}</span>
          </div>
          <button type="button" className="sis-btn-retry" onClick={reload}>
            Retry
          </button>
        </div>
      )}

      {/* Table Card */}
      <div className="sis-table-card">
        <DataTable
          columns={columns}
          rows={paginatedStudents}
          sortConfig={sortConfig}
          onSort={toggleSort}
          loading={loading}
          emptyState={
            <div className="sis-empty-state">
              <span className="material-symbols-outlined sis-empty-icon">
                person_search
              </span>
              <h3>No students match your criteria</h3>
              <p>
                {hasActiveFilters
                  ? "Try adjusting your search query, grade, or status filter."
                  : "No student records are currently available."}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="sis-btn-secondary"
                  onClick={resetFilters}
                >
                  Reset Filters
                </button>
              )}
            </div>
          }
        />

        {!loading && (
          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            startItem={pagination.startItem}
            endItem={pagination.endItem}
            pageSize={pagination.pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        )}
      </div>
    </section>
  );
}
