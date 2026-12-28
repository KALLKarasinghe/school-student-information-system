import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";

// Django backend base URL eka
const API_URL = "http://127.0.0.1:8000/api";

// --- REUSABLE DASHBOARD LAYOUT SHELL ---
function DashboardLayout({ activeTab, setActiveTab, studentCount, courseCount, children }) {
  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <h2 className="sidebar-logo">SIS Admin</h2>
        <nav className="nav-list">
          <button
            className={`nav-btn ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            <span>Overview</span>
          </button>
          <button
            className={`nav-btn ${activeTab === "students" ? "active" : ""}`}
            onClick={() => setActiveTab("students")}
          >
            <span>Students</span>
            <span className="nav-count">{studentCount}</span>
          </button>
          <button
            className={`nav-btn ${activeTab === "subjects" ? "active" : ""}`}
            onClick={() => setActiveTab("subjects")}
          >
            <span>Subjects</span>
            <span className="nav-count">{courseCount}</span>
          </button>
        </nav>
      </aside>

      <div className="main-wrapper">
        <header className="top-navbar">
          <h3 className="page-title">{activeTab} Dashboard</h3>
          <div className="admin-badge">Admin User</div>
        </header>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}

// --- MAIN ADMIN DASHBOARD COMPONENT ---
export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const [activities, setActivities] = useState([
    "System initialized and connected to API",
    "Loaded student and subject records",
  ]);

  const [newStudent, setNewStudent] = useState({ name: "", email: "", course: "" });
  const [newCourse, setNewCourse] = useState({ code: "", title: "" });

  const logActivity = (message) => {
    setActivities((prev) => [message, ...prev].slice(0, 5));
  };

  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  // --- FUNCTION 1: Fetch Students ---
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/students/`);
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      }
    } catch (error) {
      console.error("Error loading students:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- FUNCTION 2: Fetch Courses / Subjects ---
  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_URL}/courses/`);
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error("Error loading courses:", error);
    }
  };

  // --- FUNCTION 3: Add New Student ---
  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.email) return;

    try {
      const response = await fetch(`${API_URL}/students/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });

      if (response.ok) {
        const createdStudent = await response.json();
        setStudents([...students, createdStudent]);
        logActivity(`Added new student: ${createdStudent.name}`);
        setNewStudent({ name: "", email: "", course: "" });
      }
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  // --- FUNCTION 4: Delete Student ---
  const handleDeleteStudent = async (id, name) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const response = await fetch(`${API_URL}/students/${id}/`, {
        method: "DELETE",
      });

      if (response.ok) {
        setStudents(students.filter((student) => student.id !== id));
        logActivity(`Removed student: ${name}`);
      }
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  // --- FUNCTION 5: Add New Subject / Course ---
  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!newCourse.code || !newCourse.title) return;

    try {
      const response = await fetch(`${API_URL}/courses/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCourse),
      });

      if (response.ok) {
        const createdCourse = await response.json();
        setCourses([...courses, createdCourse]);
        logActivity(`Added new subject: ${createdCourse.code}`);
        setNewCourse({ code: "", title: "" });
      }
    } catch (error) {
      console.error("Error adding course:", error);
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalClasses = new Set(students.map((s) => s.course).filter(Boolean)).size;

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      studentCount={students.length}
      courseCount={courses.length}
    >
      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div>
          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">Total Students</span>
              <h2 className="kpi-value">{students.length}</h2>
            </div>
            <div className="kpi-card green">
              <span className="kpi-label">Total Classes</span>
              <h2 className="kpi-value">{totalClasses || courses.length}</h2>
            </div>
            <div className="kpi-card purple">
              <span className="kpi-label">Active Subjects</span>
              <h2 className="kpi-value">{courses.length}</h2>
            </div>
            <div className="kpi-card amber">
              <span className="kpi-label">Avg. Attendance</span>
              <h2 className="kpi-value">92%</h2>
            </div>
          </div>

          <div className="two-col-grid">
            <div className="panel">
              <h4 className="panel-title">Quick Actions</h4>
              <div className="quick-action-row">
                <button className="btn btn-primary" onClick={() => setActiveTab("students")}>
                  + Add Student
                </button>
                <button className="btn btn-secondary" onClick={() => setActiveTab("students")}>
                  View Directory
                </button>
                <button className="btn btn-secondary" onClick={() => setActiveTab("subjects")}>
                  Manage Subjects
                </button>
              </div>
            </div>

            <div className="panel">
              <h4 className="panel-title">Recent Activity</h4>
              <ul className="activity-list">
                {activities.map((item, index) => (
                  <li key={index} className="activity-item">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS */}
      {activeTab === "students" && (
        <div>
          <form onSubmit={handleAddStudent} className="panel">
            <h4 className="panel-title">Add New Student</h4>
            <div className="input-row">
              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Class / Subject Code"
                value={newStudent.course}
                onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
                className="form-input"
              />
              <button type="submit" className="btn btn-primary">
                Add Student
              </button>
            </div>
          </form>

          <input
            type="text"
            placeholder="Search student directory by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input search-input"
          />

          <div className="panel">
            {loading ? (
              <p>Loading students...</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Class / Subject</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="4">No students found.</td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>{student.name}</td>
                        <td>{student.email}</td>
                        <td>{student.course || "-"}</td>
                        <td>
                          <button
                            onClick={() => handleDeleteStudent(student.id, student.name)}
                            className="btn btn-danger"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SUBJECTS */}
      {activeTab === "subjects" && (
        <div>
          <form onSubmit={handleAddCourse} className="panel">
            <h4 className="panel-title">Add New Subject</h4>
            <div className="input-row">
              <input
                type="text"
                placeholder="Subject Code (e.g. CS101)"
                value={newCourse.code}
                onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                className="form-input"
                required
              />
              <input
                type="text"
                placeholder="Subject Title"
                value={newCourse.title}
                onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                className="form-input"
                required
              />
              <button type="submit" className="btn btn-primary">
                Add Subject
              </button>
            </div>
          </form>

          <div className="panel">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Subject Code</th>
                  <th>Subject Title</th>
                </tr>
              </thead>
              <tbody>
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan="2">No subjects available.</td>
                  </tr>
                ) : (
                  courses.map((course) => (
                    <tr key={course.id}>
                      <td>{course.code}</td>
                      <td>{course.title}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}