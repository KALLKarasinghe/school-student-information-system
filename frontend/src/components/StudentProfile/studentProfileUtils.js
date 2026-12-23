export function getFullName(student) {
  if (!student) return "Unknown Student";
  const name = `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim();
  return name || "Unknown Student";
}

export function getInitials(student) {
  if (!student) return "ST";
  const first = (student.firstName ?? "").trim();
  const last = (student.lastName ?? "").trim();
  if (first && last) return `${first[0]}${last[0]}`.toUpperCase();
  if (first) return first.slice(0, 2).toUpperCase();
  if (last) return last.slice(0, 2).toUpperCase();
  return "ST";
}

export function formatDate(dateString) {
  if (!dateString) return "Not available";
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "Not available";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function formatWeekday(dateString) {
  if (!dateString) return "";
  const parsed = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", { weekday: "short" }).format(parsed);
}

export function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return null;
  const birthDate = new Date(`${dateOfBirth}T00:00:00`);
  if (Number.isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

export function getStatusVariant(status) {
  const normalized = (status || "").trim().toLowerCase();
  if (normalized === "active") return "active";
  if (normalized === "transferred") return "transferred";
  if (normalized === "inactive") return "inactive";
  return "unknown";
}

export function getAttendanceTone(status) {
  const normalized = (status || "").trim().toLowerCase();
  if (normalized === "present") return "present";
  if (normalized === "absent") return "absent";
  if (normalized === "late") return "late";
  if (normalized === "excused") return "excused";
  return "neutral";
}

export function getGradeVariant(grade) {
  const normalized = (grade || "").trim().toUpperCase();
  if (["A", "B", "C", "S", "W"].includes(normalized)) {
    return normalized.toLowerCase();
  }
  return "neutral";
}

export function formatPercentage(count, total) {
  if (!total || total <= 0 || typeof count !== "number" || Number.isNaN(count)) {
    return "0.0%";
  }
  return `${((count / total) * 100).toFixed(1)}%`;
}

export function formatMarksScore(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return "—";
  return value.toFixed(1);
}
