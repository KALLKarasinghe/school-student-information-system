export const STUDENT_STATUS = Object.freeze({
  ACTIVE: "Active",
  INACTIVE: "Inactive",
  TRANSFERRED: "Transferred",
});

export const GRADE_OPTIONS = Object.freeze([
  "All Grades",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "Grade 13",
]);

export const STATUS_OPTIONS = Object.freeze([
  "All Statuses",
  STUDENT_STATUS.ACTIVE,
  STUDENT_STATUS.INACTIVE,
  STUDENT_STATUS.TRANSFERRED,
]);

export const SECTION_OPTIONS = Object.freeze([
  "Section A",
  "Section B",
  "Section C",
]);

export const GENDER_OPTIONS = Object.freeze(["Female", "Male", "Other"]);

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = Object.freeze([5, 10, 15, 25]);

const ENV = typeof import.meta !== "undefined" && import.meta.env ? import.meta.env : {};

export const API_CONFIG = Object.freeze({
  BASE_URL: ENV.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  USE_MOCK:
    ENV.VITE_USE_MOCK_API !== undefined
      ? ENV.VITE_USE_MOCK_API === "true"
      : !ENV.VITE_API_BASE_URL,
  TIMEOUT_MS: 10000,
});
