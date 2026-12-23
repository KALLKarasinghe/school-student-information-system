import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StudentProfileHeader from "../../components/StudentProfile/StudentProfileHeader";
import PersonalInformationCard from "../../components/StudentProfile/PersonalInformationCard";
import GuardianInformationCard from "../../components/StudentProfile/GuardianInformationCard";
import AttendanceSummaryCard from "../../components/StudentProfile/AttendanceSummaryCard";
import AcademicResultsCard from "../../components/StudentProfile/AcademicResultsCard";
import StudentProfileSkeleton from "../../components/StudentProfile/StudentProfileSkeleton";
import StudentNotFound from "../../components/StudentProfile/StudentNotFound";
import { getFullName } from "../../components/StudentProfile/studentProfileUtils";
import { getStudentProfileById } from "../../services/studentProfileService";
import "../../styles/student-profile.css";

export default function StudentProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, setState] = useState({
    id,
    student: null,
    loading: true,
    error: false,
  });

  useEffect(() => {
    let active = true;

    getStudentProfileById(id)
      .then((record) => {
        if (!active) return;
        setState({ id, student: record, loading: false, error: false });
      })
      .catch(() => {
        if (!active) return;
        setState({ id, student: null, loading: false, error: true });
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isLoading = state.id !== id || state.loading;
  const student = state.id === id ? state.student : null;
  const hasError = state.id === id && state.error;

  if (isLoading) {
    return (
      <>
        <header className="sp-topbar">
          <div>
            <h1 className="sp-topbar-title">Student Profile</h1>
            <p className="sp-topbar-subtitle">Loading student record…</p>
          </div>
        </header>
        <StudentProfileSkeleton />
      </>
    );
  }

  if (hasError || !student) {
    return (
      <>
        <header className="sp-topbar">
          <div>
            <h1 className="sp-topbar-title">Student Profile</h1>
            <p className="sp-topbar-subtitle">Student record lookup</p>
          </div>
        </header>
        <StudentNotFound studentId={id} onBack={() => navigate("/students")} />
      </>
    );
  }

  const fullName = getFullName(student);

  return (
    <>
      <header className="sp-topbar">
        <div>
          <h1 className="sp-topbar-title">Student Profile</h1>
          <p className="sp-topbar-subtitle">
            View student record, attendance, and academic results
          </p>
        </div>
        <div className="sp-topbar-right">
          <Link className="sp-btn sp-btn-secondary" to="/students">
            <span className="material-symbols-outlined" aria-hidden="true">
              groups
            </span>
            All Students
          </Link>
        </div>
      </header>

      <div className="sp-page">
        <nav className="sp-breadcrumb-row" aria-label="Breadcrumb">
          <Link className="sp-back-link" to="/students">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span>Student Profile</span>
          </Link>
          <span className="sp-breadcrumb-sep" aria-hidden="true">/</span>
          <span className="sp-breadcrumb-current">{fullName}</span>
        </nav>

        <StudentProfileHeader
          student={student}
          editHref={`/students/${student.id}/edit`}
        />

        <div className="sp-info-grid">
          <PersonalInformationCard student={student} />
          <GuardianInformationCard guardian={student.guardian} />
        </div>

        <AttendanceSummaryCard attendance={student.attendance} />
        <AcademicResultsCard results={student.academicResults} student={student} />
      </div>
    </>
  );
}
