import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { studentService } from "../services/StudentService";
import AddEditStudent from "./Students/addeditStudent";
import "./StudentFormPage.css";

function mapStudentToFormInitialData(student) {
  return {
    studentId: student.admissionNo,
    fullName: student.fullName,
    dateOfBirth: student.dateOfBirth || "2010-01-01",
    gender: student.gender || "Male",
    residentialAddress: student.address || "",
    guardianFullName: student.guardianName || "",
    relationship:
      student.guardian?.relationship &&
      student.guardian.relationship !== "Parent / Guardian"
        ? student.guardian.relationship
        : "Father",
    primaryMobile: student.guardianContact || "",
    grade: student.grade || "Grade 10",
    classSection: student.section || "Section A",
    enrollmentStatus: student.status || "Active",
  };
}

function mapFormPayloadToStudent(payload, existingStudent = null) {
  const nameParts = (payload.full_name || "").trim().split(/\s+/).filter(Boolean);
  const firstName = nameParts[0] || "";
  const lastName = nameParts.slice(1).join(" ") || firstName;

  return {
    admissionNo: payload.admission_number,
    firstName,
    lastName,
    dateOfBirth: payload.date_of_birth,
    gender: payload.gender,
    address: payload.residential_address,
    grade: payload.grade,
    section: payload.class_section,
    guardianName: payload.guardian_name,
    guardianContact: payload.guardian_phone,
    attendancePercentage: existingStudent?.attendancePercentage ?? null,
    status: payload.enrollment_status,
  };
}

/**
 * Integrates the team's AddEditStudent component with StudentService
 * for both Create (/students/new) and Edit (/students/:id/edit) routes.
 */
export function StudentFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(isEditMode);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!isEditMode) return;
    let active = true;

    studentService
      .getStudentById(id)
      .then((result) => {
        if (active) {
          setStudent(result);
          setLoadError("");
        }
      })
      .catch((err) => {
        if (active) {
          setLoadError(err?.message || "Unable to load student record.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  const handleSave = async (payload) => {
    const mapped = mapFormPayloadToStudent(payload, student);
    if (isEditMode) {
      await studentService.updateStudent(id, mapped);
    } else {
      await studentService.createStudent(mapped);
    }
    navigate("/students");
  };

  if (loading) {
    return (
      <div className="sis-form-state" role="status" aria-live="polite">
        <div className="sis-spinner" aria-hidden="true" />
        <p>Loading student record...</p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="sis-form-state">
        <p>{loadError}</p>
        <button
          type="button"
          className="sis-btn-primary"
          onClick={() => navigate("/students")}
        >
          Back to Directory
        </button>
      </div>
    );
  }

  return (
    <AddEditStudent
      key={isEditMode ? `edit-${id}` : "create"}
      initialData={student ? mapStudentToFormInitialData(student) : null}
      onSave={handleSave}
      onCancel={() => navigate("/students")}
    />
  );
}
