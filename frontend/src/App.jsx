import { useMemo, useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import AddEditStudent from "./pages/Students/addeditStudent";
import StudentProfilePage from "./pages/Students/StudentProfilePage";
import SubjectAndResult from "./pages/Subject & Result/SubjectAndResult";
import {
  getFullName,
  getInitials,
  getStatusVariant,
} from "./components/StudentProfile/studentProfileUtils";
import { studentProfiles } from "./data/studentProfileData";
import "./App.css";
import "./styles/student-profile.css";

const STATUS_FILTERS = ["All", "Active", "Inactive", "Transferred"];

function DashboardShell({ children }) {
  const { pathname } = useLocation();
  const isStudentsSection =
    pathname.startsWith("/students") && pathname !== "/students/new";

  return (
    <div className="sh-app">
      <aside className="sh-sidebar">
        <Link className="sh-brand" to="/students">
          <span className="sh-brand-mark" aria-hidden="true">
            S
          </span>
          <span className="sh-brand-text">
            <strong>School Hub</strong>
            <small>Student Info System</small>
          </span>
        </Link>

        <div className="sh-nav-section-label">Menu</div>
        <nav className="sh-nav" aria-label="Main navigation">
          <NavLink className="sh-nav-link" to="/dashboard">
            <span className="material-symbols-outlined" aria-hidden="true">
              dashboard
            </span>
            <span className="sh-nav-label">Dashboard</span>
          </NavLink>
          <Link
            className={`sh-nav-link ${isStudentsSection ? "active" : ""}`}
            aria-current={isStudentsSection ? "page" : undefined}
            to="/students"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              groups
            </span>
            <span className="sh-nav-label">Students</span>
          </Link>
          <NavLink className="sh-nav-link" to="/students/new" end>
            <span className="material-symbols-outlined" aria-hidden="true">
              person_add
            </span>
            <span className="sh-nav-label">Add Student</span>
          </NavLink>
          <NavLink className="sh-nav-link" to="/results">
            <span className="material-symbols-outlined" aria-hidden="true">
              workspace_premium
            </span>
            <span className="sh-nav-label">Results</span>
          </NavLink>
        </nav>

        <div className="sh-user-card">
          <span className="sh-user-avatar" aria-hidden="true">
            NP
          </span>
          <div className="sh-user-info">
            <strong>Nimali Perera</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="sh-main">{children}</main>
    </div>
  );
}

function StudentsPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studentProfiles.filter((student) => {
      const matchesStatus =
        statusFilter === "All" ||
        (student.status || "").toLowerCase() === statusFilter.toLowerCase();
      if (!matchesStatus) return false;
      if (!q) return true;

      return (
        getFullName(student).toLowerCase().includes(q) ||
        (student.admissionNumber || "").toLowerCase().includes(q) ||
        (student.grade || "").toLowerCase().includes(q) ||
        (student.className || "").toLowerCase().includes(q)
      );
    });
  }, [query, statusFilter]);

  return (
    <>
      <header className="sp-topbar">
        <div>
          <h1 className="sp-topbar-title">Students</h1>
          <p className="sp-topbar-subtitle">
            Browse, search, and open student profile records
          </p>
        </div>
        <div className="sp-topbar-right">
          <Link className="sp-btn sp-btn-primary" to="/students/new">
            <span className="material-symbols-outlined" aria-hidden="true">
              add
            </span>
            Add Student
          </Link>
        </div>
      </header>

      <div className="sp-page">
        <div className="sh-directory-toolbar">
          <label className="sh-search-box" aria-label="Search students">
            <span className="material-symbols-outlined" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              placeholder="Search by name, admission no, or class…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="sh-filter-pills" role="group" aria-label="Filter by status">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                className={`sh-filter-pill ${statusFilter === status ? "is-active" : ""}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="sp-empty-state">
            <span className="material-symbols-outlined" aria-hidden="true">
              search_off
            </span>
            <p>No students match your current search or filter.</p>
          </div>
        ) : (
          <div className="sh-student-table-card">
            {filteredStudents.map((student) => (
              <button
                type="button"
                key={student.id}
                className="sh-student-row"
                onClick={() => navigate(`/students/${student.id}`)}
              >
                <span className="sh-row-avatar" aria-hidden="true">
                  {getInitials(student)}
                </span>
                <span className="sh-row-name">
                  <strong>{getFullName(student)}</strong>
                  <span>{student.admissionNumber}</span>
                </span>
                <span className="sh-row-meta">
                  {student.grade} · {student.className}
                </span>
                <span className="sh-row-medium">{student.medium} Medium</span>
                <span
                  className={`sp-status-badge sp-status-badge-${getStatusVariant(student.status)}`}
                >
                  <span className="sp-status-dot" aria-hidden="true" />
                  {student.status}
                </span>
                <span
                  className="material-symbols-outlined sh-row-chevron"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function StudentNewRoute() {
  const navigate = useNavigate();
  return <AddEditStudent onCancel={() => navigate("/students")} />;
}

function StudentEditRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = studentProfiles.find((item) => item.id === id);

  const initialData = student
    ? {
        studentId: student.admissionNumber,
        fullName: getFullName(student),
        dateOfBirth: student.dateOfBirth,
        gender: student.gender,
        residentialAddress: student.address,
        guardianFullName: student.guardian?.name || "",
        relationship: student.guardian?.relationship || "Father",
        primaryMobile: student.guardian?.phone || "",
        guardianNic: student.guardian?.nic || "",
        grade: student.grade,
        classSection: student.className,
        enrollmentStatus: student.status,
        admissionDate: student.admissionDate,
        mediumOfInstruction: student.medium ? `${student.medium} Medium` : "English Medium",
      }
    : null;

  return (
    <AddEditStudent
      initialData={initialData}
      onCancel={() => navigate(id ? `/students/${id}` : "/students")}
    />
  );
}

function App() {
  return (
    <BrowserRouter>
      <DashboardShell>
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route path="/dashboard" element={<StudentsPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/new" element={<StudentNewRoute />} />
          <Route path="/students/:id" element={<StudentProfilePage />} />
          <Route path="/students/:id/edit" element={<StudentEditRoute />} />
          <Route path="/results" element={<SubjectAndResult />} />
          <Route path="*" element={<Navigate to="/students" replace />} />
        </Routes>
      </DashboardShell>
    </BrowserRouter>
  );
}

export default App;
