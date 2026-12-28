export const USER_ROLES = [
  "Principal / Admin",
  "Class Teacher",
  "Subject Teacher",
  "Data Entry Clerk",
];

export const USER_STATUSES = ["Active", "Pending", "Inactive"];

/**
 * Initial mock staff accounts structured to match the upcoming
 * Django REST Framework User Management API response.
 */
export const MOCK_USERS = [
  {
    id: 1,
    fullName: "Mrs. Anoma Ratnayake",
    email: "anoma.ratnayake@schoolhub.lk",
    initials: "AR",
    avatarTone: "primary",
    role: "Principal / Admin",
    lastLogin: "15 Dec 2026, 08:12 AM",
    status: "Active",
  },
  {
    id: 2,
    fullName: "Mrs. Malini Wickramasinghe",
    email: "malini.w@schoolhub.lk",
    initials: "MW",
    avatarTone: "info",
    role: "Class Teacher",
    lastLogin: "15 Dec 2026, 08:30 AM",
    status: "Active",
  },
  {
    id: 3,
    fullName: "Mr. Ruwan Jayasinghe",
    email: "ruwan.j@schoolhub.lk",
    initials: "RJ",
    avatarTone: "secondary",
    role: "Class Teacher",
    lastLogin: "14 Dec 2026, 03:45 PM",
    status: "Active",
  },
  {
    id: 4,
    fullName: "Mr. Suresh Karunaratne",
    email: "suresh.k@schoolhub.lk",
    initials: "SK",
    avatarTone: "warning",
    role: "Data Entry Clerk",
    lastLogin: "15 Dec 2026, 08:05 AM",
    status: "Active",
  },
  {
    id: 5,
    fullName: "Ms. Dilani Pathirana",
    email: "dilani.p@schoolhub.lk",
    initials: "DP",
    avatarTone: "error",
    role: "Subject Teacher",
    lastLogin: "Never logged in",
    status: "Pending",
  },
  {
    id: 6,
    fullName: "Mr. Pradeep Bandara",
    email: "pradeep.b@schoolhub.lk",
    initials: "PB",
    avatarTone: "secondary",
    role: "Subject Teacher",
    lastLogin: "02 Nov 2026, 11:20 AM",
    status: "Inactive",
  },
];
