import { useState } from "react";
import "./addeditStudent.css";

const DEFAULT_FORM_VALUES = {
  studentId: "SH-2026-0150",
  fullName: "",
  dateOfBirth: "2011-05-14",
  gender: "Male",
  birthCertOrNic: "",
  studentEmail: "",
  residentialAddress: "",
  guardianFullName: "",
  relationship: "Father",
  primaryMobile: "",
  guardianNic: "",
  grade: "Grade 10",
  classSection: "Science A",
  enrollmentStatus: "Active",
  admissionDate: "2026-01-12",
  mediumOfInstruction: "English Medium",
};

const GENDER_OPTIONS = ["Male", "Female", "Other"];

const RELATIONSHIP_OPTIONS = ["Father", "Mother", "Legal Guardian", "Other"];

const GRADE_OPTIONS = [
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Grade 13",
];

const CLASS_SECTION_OPTIONS = [
  "Science A",
  "Science B",
  "Commerce A",
  "Arts A",
  "Section A",
  "Section B",
];

const ENROLLMENT_STATUS_OPTIONS = ["Active", "Inactive", "Transferred", "Graduated"];

const MEDIUM_OPTIONS = ["English Medium", "Sinhala Medium", "Tamil Medium"];

function validateField(name, value) {
  const trimmed = typeof value === "string" ? value.trim() : "";

  switch (name) {
    case "fullName":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 3) return "Full name must be at least 3 characters.";
      return "";

    case "dateOfBirth": {
      if (!trimmed) return "Date of birth is required.";
      const dob = new Date(trimmed);
      if (Number.isNaN(dob.getTime())) return "Enter a valid date of birth.";
      if (dob > new Date()) return "Date of birth cannot be in the future.";
      return "";
    }

    case "gender":
      return trimmed ? "" : "Gender is required.";

    case "studentEmail":
      if (!trimmed) return "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter a valid email address (e.g., ashan.r@student.schoolhub.lk).";
      }
      return "";

    case "residentialAddress":
      if (!trimmed) return "Residential address is required.";
      if (trimmed.length < 5) return "Please enter a complete residential address.";
      return "";

    case "guardianFullName":
      if (!trimmed) return "Guardian full name is required.";
      if (trimmed.length < 2) return "Guardian full name must be at least 2 characters.";
      return "";

    case "relationship":
      return trimmed ? "" : "Relationship is required.";

    case "primaryMobile": {
      if (!trimmed) return "Primary mobile number is required.";
      const digits = trimmed.replace(/\D/g, "");
      if (!/^[+\d\s()-]{7,20}$/.test(trimmed) || digits.length < 9 || digits.length > 15) {
        return "Enter a valid mobile number (e.g., +94 77 345 6789).";
      }
      return "";
    }

    case "guardianNic":
      if (!trimmed) return "Guardian NIC number is required.";
      if (!/^(\d{9}[VvXx]|\d{12})$/.test(trimmed)) {
        return "Enter a valid NIC number (12 digits or 9 digits followed by V/X).";
      }
      return "";

    case "grade":
      return trimmed ? "" : "Grade is required.";

    case "classSection":
      return trimmed ? "" : "Class section is required.";

    case "enrollmentStatus":
      return trimmed ? "" : "Enrollment status is required.";

    case "admissionDate":
      return trimmed ? "" : "Admission date is required.";

    default:
      return "";
  }
}

function validateForm(values) {
  const nextErrors = {};
  Object.keys(values).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) nextErrors[field] = error;
  });
  return nextErrors;
}

function AddEditStudent({ initialData = null, onSave, onCancel }) {
  const isEditMode = Boolean(initialData);

  const [formData, setFormData] = useState(() =>
    initialData ? { ...DEFAULT_FORM_VALUES, ...initialData } : DEFAULT_FORM_VALUES
  );
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [notification, setNotification] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const message = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleCancel = () => {
    setErrors({});
    setNotification(null);
    if (onCancel) {
      onCancel();
      return;
    }
    setFormData(initialData ? { ...DEFAULT_FORM_VALUES, ...initialData } : DEFAULT_FORM_VALUES);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setNotification(null);

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setNotification({
        type: "error",
        message: "Please fix the highlighted validation errors before saving.",
      });
      return;
    }

    const payload = {
      admission_number: formData.studentId,
      full_name: formData.fullName.trim(),
      date_of_birth: formData.dateOfBirth,
      gender: formData.gender,
      birth_certificate_or_nic: formData.birthCertOrNic.trim(),
      student_email: formData.studentEmail.trim(),
      residential_address: formData.residentialAddress.trim(),
      guardian_name: formData.guardianFullName.trim(),
      relationship: formData.relationship,
      guardian_phone: formData.primaryMobile.trim(),
      guardian_nic: formData.guardianNic.trim(),
      grade: formData.grade,
      class_section: formData.classSection,
      enrollment_status: formData.enrollmentStatus,
      admission_date: formData.admissionDate,
      medium_of_instruction: formData.mediumOfInstruction,
    };

    setSubmitting(true);
    try {
      if (onSave) {
        await onSave(payload);
        setNotification({
          type: "success",
          message: isEditMode
            ? `Student "${payload.full_name}" updated successfully.`
            : `Student "${payload.full_name}" registered successfully.`,
        });
      } else {
        setNotification({
          type: "info",
          message: `Form validated for "${payload.full_name}" (${payload.admission_number}). Connect the Django REST API endpoint to save this record to the database.`,
        });
      }
    } catch (err) {
      setNotification({
        type: "error",
        message: err?.message || "Failed to save student record. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <div className="aes-page">
      <div className="aes-container">
        <header className="aes-header">
          <div>
            <h1 className="aes-title">
              {isEditMode ? "Edit Student Profile" : "Student Registration Form"}
            </h1>
            <p className="aes-subtitle">
              Complete personal, guardian, and academic placement details.
            </p>
          </div>
          <div className="aes-id-badge">ID: {formData.studentId}</div>
        </header>

        {notification && (
          <div className={`aes-alert aes-alert-${notification.type}`} role="alert">
            <span>{notification.message}</span>
            <button
              type="button"
              className="aes-alert-close"
              onClick={() => setNotification(null)}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        <form className="aes-form" onSubmit={handleSubmit} noValidate>
          {/* Section 1: Personal Details */}
          <section className="aes-card">
            <div className="aes-card-header">
              <h2 className="aes-card-title">Personal Details</h2>
              <p className="aes-card-subtitle">
                Official student identity and residential information
              </p>
            </div>

            <div className="aes-grid aes-grid-2">
              <div className="aes-field aes-col-full">
                <label htmlFor="fullName" className="aes-label">
                  Full Name <span className="aes-required">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  className={`aes-input ${errors.fullName ? "aes-invalid" : ""}`}
                  placeholder="e.g., Ashan Pradeep Rajapaksa"
                  value={formData.fullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.fullName && <span className="aes-error-text">{errors.fullName}</span>}
              </div>

              <div className="aes-field">
                <label htmlFor="dateOfBirth" className="aes-label">
                  Date of Birth <span className="aes-required">*</span>
                </label>
                <input
                  id="dateOfBirth"
                  name="dateOfBirth"
                  type="date"
                  max={todayIso}
                  className={`aes-input ${errors.dateOfBirth ? "aes-invalid" : ""}`}
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.dateOfBirth && (
                  <span className="aes-error-text">{errors.dateOfBirth}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="gender" className="aes-label">
                  Gender <span className="aes-required">*</span>
                </label>
                <select
                  id="gender"
                  name="gender"
                  className={`aes-select ${errors.gender ? "aes-invalid" : ""}`}
                  value={formData.gender}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  {GENDER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.gender && <span className="aes-error-text">{errors.gender}</span>}
              </div>

              <div className="aes-field">
                <label htmlFor="birthCertOrNic" className="aes-label">
                  Birth Certificate / NIC No
                </label>
                <input
                  id="birthCertOrNic"
                  name="birthCertOrNic"
                  type="text"
                  className="aes-input aes-mono"
                  placeholder="e.g., BC-2011-88421"
                  value={formData.birthCertOrNic}
                  onChange={handleChange}
                />
              </div>

              <div className="aes-field">
                <label htmlFor="studentEmail" className="aes-label">
                  Student Email (Optional)
                </label>
                <input
                  id="studentEmail"
                  name="studentEmail"
                  type="email"
                  className={`aes-input ${errors.studentEmail ? "aes-invalid" : ""}`}
                  placeholder="ashan.r@student.schoolhub.lk"
                  value={formData.studentEmail}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.studentEmail && (
                  <span className="aes-error-text">{errors.studentEmail}</span>
                )}
              </div>

              <div className="aes-field aes-col-full">
                <label htmlFor="residentialAddress" className="aes-label">
                  Residential Address <span className="aes-required">*</span>
                </label>
                <input
                  id="residentialAddress"
                  name="residentialAddress"
                  type="text"
                  className={`aes-input ${errors.residentialAddress ? "aes-invalid" : ""}`}
                  placeholder="No. 42, Dharmapala Mawatha, Colombo 07"
                  value={formData.residentialAddress}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.residentialAddress && (
                  <span className="aes-error-text">{errors.residentialAddress}</span>
                )}
              </div>
            </div>
          </section>

          {/* Section 2: Guardian Details */}
          <section className="aes-card">
            <div className="aes-card-header">
              <h2 className="aes-card-title">Guardian Details</h2>
              <p className="aes-card-subtitle">
                Primary parent or legal guardian contact for school notices
              </p>
            </div>

            <div className="aes-grid aes-grid-2">
              <div className="aes-field">
                <label htmlFor="guardianFullName" className="aes-label">
                  Guardian Full Name <span className="aes-required">*</span>
                </label>
                <input
                  id="guardianFullName"
                  name="guardianFullName"
                  type="text"
                  className={`aes-input ${errors.guardianFullName ? "aes-invalid" : ""}`}
                  placeholder="e.g., Mr. Nimal Rajapaksa"
                  value={formData.guardianFullName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.guardianFullName && (
                  <span className="aes-error-text">{errors.guardianFullName}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="relationship" className="aes-label">
                  Relationship <span className="aes-required">*</span>
                </label>
                <select
                  id="relationship"
                  name="relationship"
                  className={`aes-select ${errors.relationship ? "aes-invalid" : ""}`}
                  value={formData.relationship}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  {RELATIONSHIP_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.relationship && (
                  <span className="aes-error-text">{errors.relationship}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="primaryMobile" className="aes-label">
                  Primary Mobile Number <span className="aes-required">*</span>
                </label>
                <input
                  id="primaryMobile"
                  name="primaryMobile"
                  type="tel"
                  className={`aes-input aes-mono ${errors.primaryMobile ? "aes-invalid" : ""}`}
                  placeholder="+94 77 345 6789"
                  value={formData.primaryMobile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.primaryMobile && (
                  <span className="aes-error-text">{errors.primaryMobile}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="guardianNic" className="aes-label">
                  Guardian NIC Number <span className="aes-required">*</span>
                </label>
                <input
                  id="guardianNic"
                  name="guardianNic"
                  type="text"
                  className={`aes-input aes-mono ${errors.guardianNic ? "aes-invalid" : ""}`}
                  placeholder="197824501928"
                  value={formData.guardianNic}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.guardianNic && (
                  <span className="aes-error-text">{errors.guardianNic}</span>
                )}
              </div>
            </div>
          </section>

          {/* Section 3: Academic Information */}
          <section className="aes-card">
            <div className="aes-card-header">
              <h2 className="aes-card-title">Academic Information</h2>
              <p className="aes-card-subtitle">
                Grade placement, assigned class, and enrollment status
              </p>
            </div>

            <div className="aes-grid aes-grid-3">
              <div className="aes-field">
                <label htmlFor="grade" className="aes-label">
                  Grade <span className="aes-required">*</span>
                </label>
                <select
                  id="grade"
                  name="grade"
                  className={`aes-select ${errors.grade ? "aes-invalid" : ""}`}
                  value={formData.grade}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  {GRADE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.grade && <span className="aes-error-text">{errors.grade}</span>}
              </div>

              <div className="aes-field">
                <label htmlFor="classSection" className="aes-label">
                  Class Section <span className="aes-required">*</span>
                </label>
                <select
                  id="classSection"
                  name="classSection"
                  className={`aes-select ${errors.classSection ? "aes-invalid" : ""}`}
                  value={formData.classSection}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  {CLASS_SECTION_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.classSection && (
                  <span className="aes-error-text">{errors.classSection}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="enrollmentStatus" className="aes-label">
                  Enrollment Status <span className="aes-required">*</span>
                </label>
                <select
                  id="enrollmentStatus"
                  name="enrollmentStatus"
                  className={`aes-select ${errors.enrollmentStatus ? "aes-invalid" : ""}`}
                  value={formData.enrollmentStatus}
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  {ENROLLMENT_STATUS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.enrollmentStatus && (
                  <span className="aes-error-text">{errors.enrollmentStatus}</span>
                )}
              </div>

              <div className="aes-field">
                <label htmlFor="admissionDate" className="aes-label">
                  Admission Date <span className="aes-required">*</span>
                </label>
                <input
                  id="admissionDate"
                  name="admissionDate"
                  type="date"
                  className={`aes-input ${errors.admissionDate ? "aes-invalid" : ""}`}
                  value={formData.admissionDate}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.admissionDate && (
                  <span className="aes-error-text">{errors.admissionDate}</span>
                )}
              </div>

              <div className="aes-field aes-col-span-2">
                <label htmlFor="mediumOfInstruction" className="aes-label">
                  Medium of Instruction
                </label>
                <select
                  id="mediumOfInstruction"
                  name="mediumOfInstruction"
                  className="aes-select"
                  value={formData.mediumOfInstruction}
                  onChange={handleChange}
                >
                  {MEDIUM_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Footer Action Buttons */}
          <div className="aes-actions">
            <button
              type="button"
              className="aes-btn aes-btn-secondary"
              onClick={handleCancel}
              disabled={submitting}
            >
              Cancel
            </button>
            <button type="submit" className="aes-btn aes-btn-primary" disabled={submitting}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>
                {submitting
                  ? "Saving..."
                  : isEditMode
                    ? "Update Student"
                    : "Save Student"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddEditStudent;
