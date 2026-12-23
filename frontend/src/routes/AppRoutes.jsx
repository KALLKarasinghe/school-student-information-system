import { Navigate, Route, Routes } from "react-router-dom";
import { SidebarLayout } from "../components/SidebarLayout";
import Login from "../pages/Login";
import { StudentDirectoryPage } from "../pages/StudentDirectoryPage";
import { StudentFormPage } from "../pages/StudentFormPage";
import { StudentProfilePage } from "../pages/StudentProfilePage";
import SubjectAndResult from "../pages/Subject & Result/SubjectAndResult";
import { UserManagementPage } from "../pages/UserManagementPage";

function ModuleNotice({ title }) {
  return (
    <section
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "12px",
        padding: "32px",
        maxWidth: "640px",
        margin: "24px auto",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "20px", marginBottom: "8px" }}>{title}</h1>
      <p style={{ color: "#475569", fontSize: "14px" }}>
        This module is managed by another team branch and will be integrated on{" "}
        <code>develop</code>.
      </p>
    </section>
  );
}

/**
 * Central application routing.
 * Auth pages (/login) render full-screen without the sidebar;
 * portal pages render inside the shared SidebarLayout.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/*"
        element={
          <SidebarLayout>
            <Routes>
              <Route path="/" element={<Navigate to="/students" replace />} />
              <Route
                path="/dashboard"
                element={<ModuleNotice title="Dashboard" />}
              />
              <Route path="/students" element={<StudentDirectoryPage />} />
              <Route path="/students/new" element={<StudentFormPage />} />
              <Route path="/students/:id" element={<StudentProfilePage />} />
              <Route path="/students/:id/edit" element={<StudentFormPage />} />
              <Route
                path="/classes"
                element={<ModuleNotice title="Classes" />}
              />
              <Route
                path="/attendance"
                element={<ModuleNotice title="Attendance" />}
              />
              <Route path="/subjects" element={<SubjectAndResult />} />
              <Route
                path="/reports"
                element={<ModuleNotice title="Reports & Analytics" />}
              />
              <Route path="/users" element={<UserManagementPage />} />
              <Route path="*" element={<Navigate to="/students" replace />} />
            </Routes>
          </SidebarLayout>
        }
      />
    </Routes>
  );
}
