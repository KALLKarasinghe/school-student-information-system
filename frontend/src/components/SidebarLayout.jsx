import { useMemo, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { getInitials } from "../utils/studentFormatters";
import "./SidebarLayout.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: "dashboard" },
  { to: "/students", label: "Students", icon: "groups" },
  { to: "/classes", label: "Classes", icon: "class" },
  { to: "/subjects", label: "Subjects & Results", icon: "menu_book" },
  { to: "/reports", label: "Reports & Analytics", icon: "analytics" },
  { to: "/users", label: "User Management", icon: "manage_accounts" },
];

const PAGE_TITLES = {
  "/dashboard": "Dashboard",
  "/students": "Student Directory",
  "/classes": "Class Management",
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
        name:
          parsed.full_name ||
          parsed.name ||
          parsed.username ||
          "Mrs. Anoma Ratnayake",
        role: parsed.role || "Principal",
        initials: parsed.initials || "AR",
      };
    }
  } catch {
    // Ignore malformed auth storage
  }
  return {
    name: "Mrs. Anoma Ratnayake",
    role: "Principal",
    initials: "AR",
  };
}

/**
 * Shared application shell matching the School Hub Stitch design:
 * Deep Navy (#0F1B3D) sidebar, top header bar with academic term and user info,
 * and responsive mobile drawer.
 */
export function SidebarLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentUser = useMemo(() => getCurrentUser(), []);
  const headerTitle = useMemo(() => {
    if (
      location.pathname === "/students/new" ||
      /^\/students\/[^/]+\/edit$/.test(location.pathname)
    ) {
      return "Add / Edit Student";
    }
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
    navigate("/login");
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
      <aside
        className={`sis-sidebar ${mobileOpen ? "is-open" : ""} ${
          sidebarOpen ? "" : "is-collapsed"
        }`}
      >
        <div className="sis-sidebar-brand">
          <div className="sis-brand-group">
            <div className="sis-brand-badge">
              <span className="material-symbols-outlined">school</span>
            </div>
            <div>
              <div className="sis-brand-title">School Hub</div>
              <div className="sis-brand-subtitle">SIS Admin Portal</div>
            </div>
          </div>

          <button
            type="button"
            className="sis-sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            title="Close sidebar"
          >
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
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
            <button
              type="button"
              className="sis-icon-btn sis-desktop-sidebar-toggle"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
              aria-expanded={sidebarOpen}
              title={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            >
              <span className="material-symbols-outlined">
                {sidebarOpen ? "menu_open" : "menu"}
              </span>
            </button>
            <h2 className="sis-header-title">{headerTitle}</h2>
          </div>

          <div className="sis-header-right">
            <span className="sis-term-pill">2026 · Term 3</span>

            <div className="sis-notify-wrapper">
              <button
                type="button"
                className="sis-icon-btn"
                onClick={() => setShowNotice((prev) => !prev)}
                aria-label="Notifications"
                aria-expanded={showNotice}
              >
                <span className="material-symbols-outlined">notifications</span>
                <span className="sis-notify-dot" aria-hidden="true" />
              </button>
              {showNotice && (
                <div className="sis-notify-popover" role="status">
                  No unread notifications for 2026 · Term 3.
                </div>
              )}
            </div>

            <span className="sis-header-divider" aria-hidden="true" />

            <div className="sis-user-chip">
              <span className="sis-user-avatar" aria-hidden="true">
                {currentUser.initials || getInitials(currentUser.name)}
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
