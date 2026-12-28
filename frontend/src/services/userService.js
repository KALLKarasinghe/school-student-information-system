import { MOCK_USERS } from "../data/mockUsers";

const AVATAR_TONES = ["primary", "info", "secondary", "warning", "error"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email.trim());
}

export function getInitials(fullName) {
  const cleaned = fullName
    .replace(/^(Mr\.|Mrs\.|Ms\.|Dr\.|Rev\.)\s*/i, "")
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Frontend user management service layer.
 * Uses local mock state for now and mirrors the planned Django REST endpoints
 * (GET /api/users/, POST /api/users/, PATCH /api/users/:id/, DELETE /api/users/:id/).
 */
export async function fetchUsers() {
  return MOCK_USERS.map((user) => ({ ...user }));
}

export async function inviteUser({ fullName, email, role }, currentUsers) {
  const nextId =
    currentUsers.reduce((maxId, user) => Math.max(maxId, user.id), 0) + 1;

  return {
    id: nextId,
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    initials: getInitials(fullName),
    avatarTone: AVATAR_TONES[nextId % AVATAR_TONES.length],
    role,
    lastLogin: "Never logged in",
    status: "Pending",
  };
}

export async function updateUser(userId, updates) {
  return {
    id: userId,
    ...updates,
  };
}

export async function deleteUser(userId) {
  return { id: userId, deleted: true };
}

export async function resendUserInvite(user) {
  return {
    id: user.id,
    email: user.email,
    sentAt: new Date().toISOString(),
  };
}
