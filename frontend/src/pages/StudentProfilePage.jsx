import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { StatusBadge } from "../components/StatusBadge";
import { StudentAvatar } from "../components/StudentAvatar";
import { studentService } from "../services/StudentService";
import { formatAttendance } from "../utils/studentFormatters";
import "./StudentProfilePage.css";

/**
 * Student Profile page displaying detailed student, classroom, and guardian records.
 */
export function StudentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const result = await studentService.getStudentById(id);
        if (active) setStudent(result);
      } catch (err) {
        if (active) {
          setError(err?.message || "Unable to load student profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="sis-profile-state" role="status" aria-live="polite">
        <div className="sis-spinner" aria-hidden="true" />
        <p>Loading student profile...</p>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="sis-profile-state">
        <span className="material-symbols-outlined sis-profile-error-icon">
          person_off
        </span>
        <h2>Student Profile Unavailable</h2>
        <p>{error || "The requested student record could not be found."}</p>
        <button
          type="button"
          className="sis-btn-primary"
          onClick={() => navigate("/students")}
        >
          Back to Student Directory
        </button>
      </div>
    );
  }

  return (
    <section className="sis-profile-page">
      <div className="sis-profile-topbar">
        <button
          type="button"
          className="sis-btn-secondary"
          onClick={() => navigate("/students")}
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>Back to Directory</span>
        </button>

        <button
          type="button"
          className="sis-btn-primary"
          onClick={() => navigate(`/students/${student.id}/edit`)}
        >
          <span className="material-symbols-outlined">edit</span>
          <span>Edit Student</span>
        </button>
      </div>

      {/* Hero Summary Card */}
      <div className="sis-profile-hero">
        <div className="sis-profile-identity">
          <StudentAvatar name={student.fullName} size="lg" />
          <div>
            <div className="sis-profile-name-row">
              <h1>{student.fullName}</h1>
              <StatusBadge status={student.status} />
            </div>
            <div className="sis-profile-sub-row">
              <span className="sis-admission-code">{student.admissionNo}</span>
              <span className="sis-profile-dot">·</span>
              <span>{student.gradeClassLabel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Cards Grid */}
      <div className="sis-profile-grid">
        <article className="sis-detail-card">
          <h2>Academic Information</h2>
          <dl className="sis-detail-list">
            <div>
              <dt>Admission Number</dt>
              <dd className="sis-mono-text">{student.admissionNo}</dd>
            </div>
            <div>
              <dt>Grade &amp; Class</dt>
              <dd>{student.gradeClassLabel}</dd>
            </div>
            <div>
              <dt>Academic Year</dt>
              <dd>{student.classroom.academicYear || "2026"}</dd>
            </div>
            <div>
              <dt>Attendance Rate</dt>
              <dd>{formatAttendance(student.attendancePercentage)}</dd>
            </div>
          </dl>
        </article>

        <article className="sis-detail-card">
          <h2>Personal Information</h2>
          <dl className="sis-detail-list">
            <div>
              <dt>First Name</dt>
              <dd>{student.firstName}</dd>
            </div>
            <div>
              <dt>Last Name</dt>
              <dd>{student.lastName}</dd>
            </div>
            <div>
              <dt>Date of Birth</dt>
              <dd>{student.dateOfBirth || "Not provided"}</dd>
            </div>
            <div>
              <dt>Gender</dt>
              <dd>{student.gender || "Not provided"}</dd>
            </div>
            <div>
              <dt>Home Address</dt>
              <dd>{student.address || "Not provided"}</dd>
            </div>
          </dl>
        </article>

        <article className="sis-detail-card">
          <h2>Guardian Contact</h2>
          <dl className="sis-detail-list">
            <div>
              <dt>Guardian Name</dt>
              <dd>{student.guardian.displayName}</dd>
            </div>
            <div>
              <dt>Contact Number</dt>
              <dd className="sis-mono-text">{student.guardian.displayPhone}</dd>
            </div>
            <div>
              <dt>Relationship</dt>
              <dd>{student.guardian.relationship}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
}
