import { studentProfiles } from "../data/studentProfileData";

const MOCK_LATENCY_MS = 280;

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/**
 * Fetch a single student profile by ID.
 * Replace the mock lookup with a `fetch('/api/students/${id}')` call
 * when the backend API is connected.
 */
export async function getStudentProfileById(id) {
  await delay(MOCK_LATENCY_MS);
  if (!id) return null;
  const normalizedId = String(id).trim();
  if (!normalizedId) return null;
  const record = studentProfiles.find((student) => student.id === normalizedId);
  return record ? { ...record } : null;
}

/**
 * Fetch all student profiles (summary list for directory and quick lookup).
 * Supports optional query and status filtering.
 */
export async function getStudentProfiles({ query = "", status = "All" } = {}) {
  await delay(140);
  const normalizedQuery = query.trim().toLowerCase();

  return studentProfiles.filter((student) => {
    const matchesStatus =
      status === "All" || (student.status || "").toLowerCase() === status.toLowerCase();

    if (!matchesStatus) return false;
    if (!normalizedQuery) return true;

    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    return (
      fullName.includes(normalizedQuery) ||
      (student.admissionNumber || "").toLowerCase().includes(normalizedQuery) ||
      (student.grade || "").toLowerCase().includes(normalizedQuery) ||
      (student.className || "").toLowerCase().includes(normalizedQuery)
    );
  });
}
