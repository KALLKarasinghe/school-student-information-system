/**
 * Extracts up to two uppercase initials from a student's full name.
 * @param {string} fullName
 * @returns {string}
 */
export function getInitials(fullName) {
  if (!fullName || typeof fullName !== "string") return "ST";
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Formats an admission number consistently.
 * @param {string} admissionNo
 * @returns {string}
 */
export function formatAdmissionNo(admissionNo) {
  if (!admissionNo) return "—";
  return String(admissionNo).trim().toUpperCase();
}

/**
 * Formats an attendance percentage safely without misleading fallback values.
 * @param {number|string|null|undefined} percentage
 * @returns {string}
 */
export function formatAttendance(percentage) {
  if (percentage === null || percentage === undefined || percentage === "") {
    return "N/A";
  }
  const numeric = Number(percentage);
  if (Number.isNaN(numeric)) return "N/A";
  const clamped = Math.max(0, Math.min(100, numeric));
  return `${clamped.toFixed(1).replace(/\.0$/, "")}%`;
}

/**
 * Categorizes attendance percentage for visual indicator styling.
 * @param {number|string|null|undefined} percentage
 * @returns {"high"|"medium"|"low"|"unknown"}
 */
export function getAttendanceLevel(percentage) {
  if (percentage === null || percentage === undefined || percentage === "") {
    return "unknown";
  }
  const numeric = Number(percentage);
  if (Number.isNaN(numeric)) return "unknown";
  if (numeric >= 85) return "high";
  if (numeric >= 70) return "medium";
  return "low";
}

const AVATAR_PALETTES = [
  { bg: "#DBEAFE", text: "#1D4ED8" },
  { bg: "#E0E7FF", text: "#4338CA" },
  { bg: "#D1FAE5", text: "#047857" },
  { bg: "#FEF3C7", text: "#B45309" },
  { bg: "#FCE7F3", text: "#BE185D" },
  { bg: "#E0F2FE", text: "#0369A1" },
];

/**
 * Selects a consistent, accessible avatar color pair based on student name.
 * @param {string} name
 * @returns {{ bg: string, text: string }}
 */
export function getAvatarTone(name) {
  const source = name || "Student";
  let hash = 0;
  for (let i = 0; i < source.length; i += 1) {
    hash = source.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length];
}
