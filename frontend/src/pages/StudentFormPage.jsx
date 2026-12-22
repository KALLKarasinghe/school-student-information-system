import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { studentService } from "../services/StudentService";
import {
  GENDER_OPTIONS,
  GRADE_OPTIONS,
  SECTION_OPTIONS,
  STUDENT_STATUS,
} from "../utils/constants";
import { validateStudentInput } from "../utils/studentValidators";
import "./StudentFormPage.css";

const INITIAL_FORM = {
  admissionNo: "",
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "Female",
  address: "",
  grade: "Grade 10",
  section: "Section A",
  guardianName: "",
  guardianContact: "",
  attendancePercentage: "",
  status: STUDENT_STATUS.ACTIVE,
};

/**
 * Reusable Create / Edit Student form page.
 * Validates required fields and admission number uniqueness before saving via StudentService.
 */
export function StudentFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [values, setValues] = useState(INITIAL_FORM);
  const [existingStudents, setExistingStudents] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const gradeChoices = GRADE_OPTIONS.filter((g) => g !== "All Grades");
  const statusChoices = Object.values(STUDENT_STATUS);

  useEffect(() => {
    let active = true;

    async function initialize() {
      setLoading(true);
      setSubmitError("");
      try {
        const allStudents = await studentService.listStudents();
        if (!active) return;
        setExistingStudents(allStudents);

        if (isEditMode) {
          const student = await studentService.getStudentById(id);
          if (!active) return;
          setValues({
            admissionNo: student.admissionNo,
            firstName: student.firstName,
            lastName: student.lastName,
            dateOfBirth: student.dateOfBirth || "",
            gender: student.gender || "Female",
            address: student.address || "",
            grade: student.grade || "Grade 10",
            section: student.section || "Section A",
            guardianName: student.guardianName || "",
            guardianContact: student.guardianContact || "",
            attendancePercentage:
              student.attendancePercentage !== null &&
                student.attendancePercentage !== undefined
                ? String(student.attendancePercentage)
                : "",
            status: student.status || STUDENT_STATUS.ACTIVE,
          });
        }
      } catch (err) {
        if (active) {
          setSubmitError(err?.message || "Failed to load student form data.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    initialize();
    return () => {
      active = false;
    };
  }, [id, isEditMode]);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");

    const validation = validateStudentInput(values, {
      existingStudents,
      currentId: isEditMode ? id : null,
    });

    if (!validation.isValid) {
      setFieldErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...values,
        admissionNo: values.admissionNo.trim().toUpperCase(),
        attendancePercentage:
          values.attendancePercentage === ""
            ? null
            : Number(values.attendancePercentage),
      };

      if (isEditMode) {
        await studentService.updateStudent(id, payload);
      } else {
        await studentService.createStudent(payload);
      }
      navigate("/students");
    } catch (err) {
      setSubmitError(err?.message || "Unable to save student record.");
      if (err?.fieldErrors && Object.keys(err.fieldErrors).length > 0) {
        setFieldErrors((prev) => ({ ...prev, ...err.fieldErrors }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="sis-form-state" role="status" aria-live="polite">
        <div className="sis-spinner" aria-hidden="true" />
        <p>Loading student form...</p>
      </div>
    );
  }

  return (
    <section className="sis-form-page">
      <div className="sis-form-topbar">
        <div>
          <h1>{isEditMode ? "Edit Student Record" : "Add New Student"}</h1>
          <p>
            {isEditMode
              ? "Update enrollment, classroom and guardian details."
              : "Register a new student into the school directory."}
          </p>
        </div>

        <button
          type="button"
          className="sis-btn-secondary"
          onClick={() => navigate("/students")}
        >
          <span className="material-symbols-outlined">arrow_back</span>
          <span>Back to Directory</span>
        </button>
      </div>

      {submitError && (
        <div className="sis-error-banner" role="alert">
          <div className="sis-error-content">
            <span className="material-symbols-outlined">error</span>
            <span>{submitError}</span>
          </div>
        </div>
      )}

      <form className="sis-form-card" onSubmit={handleSubmit} noValidate>
        <div className="sis-form-section">
          <h2>Enrollment &amp; Classroom</h2>
          <div className="sis-form-grid">
            <div className="sis-field">
              <label htmlFor="admissionNo">Admission Number *</label>
              <input
                id="admissionNo"
                type="text"
                className="sis-mono-input"
                placeholder="SH-2026-0025"
                value={values.admissionNo}
                onChange={handleChange("admissionNo")}
                aria-invalid={Boolean(fieldErrors.admissionNo)}
              />
              {fieldErrors.admissionNo && (
                <span className="sis-field-error">
                  {fieldErrors.admissionNo}
                </span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="status">Enrollment Status *</label>
              <select
                id="status"
                value={values.status}
                onChange={handleChange("status")}
              >
                {statusChoices.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {fieldErrors.status && (
                <span className="sis-field-error">{fieldErrors.status}</span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="grade">Grade *</label>
              <select
                id="grade"
                value={values.grade}
                onChange={handleChange("grade")}
              >
                {gradeChoices.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              {fieldErrors.grade && (
                <span className="sis-field-error">{fieldErrors.grade}</span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="section">Class / Section *</label>
              <select
                id="section"
                value={values.section}
                onChange={handleChange("section")}
              >
                {SECTION_OPTIONS.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
              {fieldErrors.section && (
                <span className="sis-field-error">{fieldErrors.section}</span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="attendancePercentage">Attendance (%)</label>
              <input
                id="attendancePercentage"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="e.g. 94.5"
                value={values.attendancePercentage}
                onChange={handleChange("attendancePercentage")}
                aria-invalid={Boolean(fieldErrors.attendancePercentage)}
              />
              {fieldErrors.attendancePercentage && (
                <span className="sis-field-error">
                  {fieldErrors.attendancePercentage}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="sis-form-section">
          <h2>Student Information</h2>
          <div className="sis-form-grid">
            <div className="sis-field">
              <label htmlFor="firstName">First Name *</label>
              <input
                id="firstName"
                type="text"
                value={values.firstName}
                onChange={handleChange("firstName")}
                aria-invalid={Boolean(fieldErrors.firstName)}
              />
              {fieldErrors.firstName && (
                <span className="sis-field-error">{fieldErrors.firstName}</span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="lastName">Last Name *</label>
              <input
                id="lastName"
                type="text"
                value={values.lastName}
                onChange={handleChange("lastName")}
                aria-invalid={Boolean(fieldErrors.lastName)}
              />
              {fieldErrors.lastName && (
                <span className="sis-field-error">{fieldErrors.lastName}</span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="dateOfBirth">Date of Birth</label>
              <input
                id="dateOfBirth"
                type="date"
                value={values.dateOfBirth}
                onChange={handleChange("dateOfBirth")}
              />
            </div>

            <div className="sis-field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                value={values.gender}
                onChange={handleChange("gender")}
              >
                {GENDER_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="sis-field sis-field-full">
              <label htmlFor="address">Home Address</label>
              <input
                id="address"
                type="text"
                placeholder="Street, city"
                value={values.address}
                onChange={handleChange("address")}
              />
            </div>
          </div>
        </div>

        <div className="sis-form-section">
          <h2>Guardian Contact</h2>
          <div className="sis-form-grid">
            <div className="sis-field">
              <label htmlFor="guardianName">Guardian Full Name *</label>
              <input
                id="guardianName"
                type="text"
                value={values.guardianName}
                onChange={handleChange("guardianName")}
                aria-invalid={Boolean(fieldErrors.guardianName)}
              />
              {fieldErrors.guardianName && (
                <span className="sis-field-error">
                  {fieldErrors.guardianName}
                </span>
              )}
            </div>

            <div className="sis-field">
              <label htmlFor="guardianContact">Guardian Phone Number *</label>
              <input
                id="guardianContact"
                type="tel"
                placeholder="+94 77 123 4567"
                value={values.guardianContact}
                onChange={handleChange("guardianContact")}
                aria-invalid={Boolean(fieldErrors.guardianContact)}
              />
              {fieldErrors.guardianContact && (
                <span className="sis-field-error">
                  {fieldErrors.guardianContact}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="sis-form-actions">
          <button
            type="button"
            className="sis-btn-secondary"
            onClick={() => navigate("/students")}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="sis-btn-primary"
            disabled={submitting}
          >
            <span className="material-symbols-outlined">save</span>
            <span>
              {submitting
                ? "Saving..."
                : isEditMode
                  ? "Save Changes"
                  : "Create Student"}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
