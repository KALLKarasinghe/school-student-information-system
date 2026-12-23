import { STUDENT_STATUS } from "./constants.js";

const ADMISSION_NO_PATTERN = /^SH-\d{4}-\d{4}$/i;

/**
 * Validates student form input before submission to the service layer.
 * @param {object} values
 * @param {object} [options]
 * @param {string[]} [options.existingAdmissionNos]
 * @param {string|number|null} [options.currentId]
 * @param {Array<{id: string|number, admissionNo: string}>} [options.existingStudents]
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateStudentInput(values, options = {}) {
  const errors = {};
  const admissionNo = (values.admissionNo || "").trim().toUpperCase();
  const firstName = (values.firstName || "").trim();
  const lastName = (values.lastName || "").trim();
  const grade = (values.grade || "").trim();
  const section = (values.section || "").trim();
  const guardianName = (values.guardianName || "").trim();
  const guardianContact = (values.guardianContact || "").trim();
  const status = values.status || STUDENT_STATUS.ACTIVE;

  if (!admissionNo) {
    errors.admissionNo = "Admission number is required.";
  } else if (!ADMISSION_NO_PATTERN.test(admissionNo)) {
    errors.admissionNo = "Use format SH-YYYY-XXXX (e.g., SH-2026-0025).";
  } else if (Array.isArray(options.existingStudents)) {
    const duplicate = options.existingStudents.find(
      (s) =>
        s.admissionNo.toUpperCase() === admissionNo &&
        String(s.id) !== String(options.currentId ?? "")
    );
    if (duplicate) {
      errors.admissionNo = `Admission number ${admissionNo} is already assigned.`;
    }
  }

  if (!firstName) {
    errors.firstName = "First name is required.";
  }
  if (!lastName) {
    errors.lastName = "Last name is required.";
  }
  if (!grade) {
    errors.grade = "Grade is required.";
  }
  if (!section) {
    errors.section = "Class section is required.";
  }
  if (!guardianName) {
    errors.guardianName = "Guardian name is required.";
  }
  if (!guardianContact) {
    errors.guardianContact = "Guardian contact number is required.";
  } else if (!/^[+\d\s()-]{7,20}$/.test(guardianContact)) {
    errors.guardianContact = "Enter a valid phone number.";
  }

  if (!Object.values(STUDENT_STATUS).includes(status)) {
    errors.status = "Select a valid enrollment status.";
  }

  if (
    values.attendancePercentage !== "" &&
    values.attendancePercentage !== null &&
    values.attendancePercentage !== undefined
  ) {
    const numeric = Number(values.attendancePercentage);
    if (Number.isNaN(numeric) || numeric < 0 || numeric > 100) {
      errors.attendancePercentage = "Attendance must be between 0 and 100.";
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
