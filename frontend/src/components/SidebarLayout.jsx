import { useState } from "react";
import { NavLink } from "react-router-dom";
import { studentService } from "../services/StudentService";
import "./SidebarLayout.css";

/**
 * Shared application shell with Deep Navy (#0F1B3D) sidebar navigation
 * and responsive mobile drawer.
 */
export function SidebarLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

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
          <span>School SIS</span>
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
            <div className="sis-brand-title">School SIS</div>
            <div className="sis-brand-subtitle">Academic Portal</div>
          </div>
        </div>

        <nav className="sis-sidebar-nav" aria-label="Primary navigation">
          <div className="sis-nav-section-label">Management</div>
          <NavLink
            to="/students"
            onClick={closeMobile}
            className={({ isActive }) =>
              `sis-nav-link ${isActive ? "is-active" : ""}`
            }
          >
            <span className="material-symbols-outlined">groups</span>
            <span>Student Directory</span>
          </NavLink>

          <NavLink
            to="/subjects"
            onClick={closeMobile}
            className={({ isActive }) =>
              `sis-nav-link ${isActive ? "is-active" : ""}`
            }
          >
            <span className="material-symbols-outlined">menu_book</span>
            <span>Subjects &amp; Results</span>
          </NavLink>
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
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="sis-main-canvas">{children}</main>
    </div>
  );
}
