import { useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { studentService } from "../services/StudentService";
import { getInitials } from "../utils/studentFormatters";
import "./SidebarLayout.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/students", label: "Students", icon: "groups" },
  { to: "/classes", label: "Classes", icon: "class" },
  { to: "/attendance", label: "Attendance", icon: "fact_check" },
  { to: "/subjects", label: "Subjects & Results", icon: "menu_book" },
  { to: "/reports", label: "Reports & Analytics", icon: "analytics" },
  { to: "/users", label: "User Management", icon: "manage_accounts" },
];

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/students": "Student Directory",
  "/classes": "Classes",
  "/attendance": "Attendance",
  "/subjects": "Subjects & Results",
  "/reports": "Reports & Analytics",
  "/users": "User Management",
};

function getCurrentUser() {
  try {
    const raw = localStorage.getItem("user") || localStorage.getItem("auth_user");
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        name: parsed.full_name || parsed.name || parsed.username || "School Admin",
        role: parsed.role || "Administrator",
      };
    }
  } catch {
    // Ignore malformed auth storage
  }
  return { name: "School Admin", role: "Administrator" };
}

/**
 * Shared application shell matching the School Hub Stitch design:
 * Deep Navy (#0F1B3D) sidebar, top header bar with academic term and user info,
 * and responsive mobile drawer.
 */
export function SidebarLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = useMemo(() => getCurrentUser(), []);
  const headerTitle = useMemo(() => {
    const matched = Object.keys(PAGE_TITLES).find((prefix) =>
      location.pathname.startsWith(prefix)
    );
    return matched ? PAGE_TITLES[matched] : "Student Directory";
  }, [location.pathname]);

  const closeMobile = () => setMobileOpen(false);

  const handleSignOut = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("auth_user");
    closeMobile();
    navigate("/students");
  };

  return (
    <div className="sis-shell">
      {/* Mobile Top Bar */}
      <header className="sis-mobile-bar">
        <button
          type="button"
          className="sis-mobile-menu-btn"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
        <div className="sis-mobile-brand">
          <span className="material-symbols-outlined sis-brand-icon">school</span>
          <span>School Hub</span>
        </div>
      </header>

      {/* Backdrop for mobile drawer */}
      {mobileOpen && (
        <div
          className="sis-sidebar-backdrop"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      {/* Deep Navy Sidebar */}
      <aside className={`sis-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="sis-sidebar-brand">
          <div className="sis-brand-badge">
            <span className="material-symbols-outlined">school</span>
          </div>
          <div>
            <div className="sis-brand-title">School Hub</div>
            <div className="sis-brand-subtitle">SIS Admin Portal</div>
          </div>
        </div>

        <nav className="sis-sidebar-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMobile}
              className={({ isActive }) =>
                `sis-nav-link ${isActive ? "is-active" : ""}`
              }
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sis-sidebar-footer">
          <div
            className={`sis-mode-pill ${
              studentService.isMockMode ? "is-mock" : "is-api"
            }`}
            title={
              studentService.isMockMode
                ? "Using local mock repository"
                : "Connected to Django REST API"
            }
          >
            <span className="sis-mode-dot" aria-hidden="true" />
            <span>
              {studentService.isMockMode ? "Mock Data Mode" : "Django API Mode"}
            </span>
          </div>

          <button
            type="button"
            className="sis-nav-link sis-signout-btn"
            onClick={handleSignOut}
          >
            <span className="material-symbols-outlined">logout</span>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="sis-content-wrapper">
        <header className="sis-top-header">
          <div className="sis-header-left">
            <h2 className="sis-header-title">{headerTitle}</h2>
            <span className="sis-term-pill">2026 · Term 3</span>
          </div>

          <div className="sis-header-right">
            <div className="sis-notify-wrapper">
              <button
                type="button"
                className="sis-icon-btn"
                onClick={() => setShowNotice((prev) => !prev)}
                aria-label="Notifications"
                aria-expanded={showNotice}
              >
                <span className="material-symbols-outlined">notifications</span>
              </button>
              {showNotice && (
                <div className="sis-notify-popover" role="status">
                  No unread notifications for 2026 · Term 3.
                </div>
              )}
            </div>

            <div className="sis-user-chip">
              <span className="sis-user-avatar" aria-hidden="true">
                {getInitials(currentUser.name)}
              </span>
              <div className="sis-user-meta">
                <span className="sis-user-name">{currentUser.name}</span>
                <span className="sis-user-role">{currentUser.role}</span>
              </div>
            </div>
          </div>
        </header>

        <main className="sis-main-canvas">{children}</main>
      </div>
    </div>
  );
}
