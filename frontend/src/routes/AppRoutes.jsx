import { Navigate, Route, Routes } from "react-router-dom";
import { SidebarLayout } from "../components/SidebarLayout";
import { StudentDirectoryPage } from "../pages/StudentDirectoryPage";
import { StudentFormPage } from "../pages/StudentFormPage";
import { StudentProfilePage } from "../pages/StudentProfilePage";
import SubjectAndResult from "../pages/Subject & Result/SubjectAndResult";

/**
 * Central application routing wrapped in the shared SidebarLayout.
 * Preserves existing team pages (Subject & Result) alongside Student Directory routes.
 */
export function AppRoutes() {
  return (
    <SidebarLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/students" replace />} />
        <Route path="/students" element={<StudentDirectoryPage />} />
        <Route path="/students/new" element={<StudentFormPage />} />
        <Route path="/students/:id" element={<StudentProfilePage />} />
        <Route path="/students/:id/edit" element={<StudentFormPage />} />
        <Route path="/subjects" element={<SubjectAndResult />} />
        <Route path="*" element={<Navigate to="/students" replace />} />
      </Routes>
    </SidebarLayout>
  );
}
