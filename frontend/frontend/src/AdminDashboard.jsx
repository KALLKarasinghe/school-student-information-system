import React, { useState, useEffect } from "react";

// Django backend base URL eka
const API_URL = "http://127.0.0.1:8000/api";

// --- REUSABLE DASHBOARD LAYOUT SHELL (Sidebar + Top Navbar + Main Area) ---
function DashboardLayout({ activeTab, setActiveTab, studentCount, courseCount, children }) {
  return (
    <div style={styles.shell}>
      {/* Sidebar Navigation */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>SIS Admin</h2>
        <nav style={styles.navList}>
          <button
            style={activeTab === "overview" ? styles.activeNavBtn : styles.navBtn}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            style={activeTab === "students" ? styles.activeNavBtn : styles.navBtn}
            onClick={() => setActiveTab("students")}
          >
            Students ({studentCount})
          </button>
          <button
            style={activeTab === "subjects" ? styles.activeNavBtn : styles.navBtn}
            onClick={() => setActiveTab("subjects")}
          >
            Subjects ({courseCount})
          </button>
        </nav>
      </aside>

      {/* Right Side: Top Navbar + Main Content */}
      <div style={styles.mainWrapper}>
        <header style={styles.topNavbar}>
          <h3 style={{ margin: 0, textTransform: "capitalize" }}>{activeTab} Dashboard</h3>
          <div style={styles.adminBadge}>Admin User</div>
        </header>

        <main style={styles.mainContent}>{children}</main>
      </div>
    </div>
  );
}

// --- MAIN ADMIN DASHBOARD COMPONENT ---
export default function AdminDashboard() {
  // Active tab state ('overview', 'students', 'subjects')
  const [activeTab, setActiveTab] = useState("overview");

  // Backend data states
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // Recent activity log (aluth actions karaddi meka auto update wenawa)
  const [activities, setActivities] = useState([
    "System initialized and connected to API",
    "Loaded student and subject records",
  ]);

  // Form states
  const [newStudent, setNewStudent] = useState({ name: "", email: "", course: "" });
  const [newCourse, setNewCourse] = useState({ code: "", title: "" });

  // Helper function: Recent activity list ekata aluth item ekak danna
  const logActivity = (message) => {
    setActivities((prev) => [message, ...prev].slice(0, 5)); // Anthima 5 witharak thiyagannawa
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

  // Search filter logic
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Unique classes ganana calculate karanawa (students la inna courses anuwa)
  const totalClasses = new Set(students.map((s) => s.course).filter(Boolean)).size;

  return (
    <DashboardLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      studentCount={students.length}
      courseCount={courses.length}
    >
      {/* TAB 1: OVERVIEW (KPI Cards + Quick Actions + Recent Activity) */}
      {activeTab === "overview" && (
        <div>
          {/* Summary KPI Stat Cards */}
          <div style={styles.kpiGrid}>
            <div style={styles.kpiCard}>
              <span style={styles.kpiLabel}>Total Students</span>
              <h2 style={styles.kpiValue}>{students.length}</h2>
            </div>
            <div style={styles.kpiCard}>
              <span style={styles.kpiLabel}>Total Classes</span>
              <h2 style={styles.kpiValue}>{totalClasses || courses.length}</h2>
            </div>
            <div style={styles.kpiCard}>
              <span style={styles.kpiLabel}>Active Subjects</span>
              <h2 style={styles.kpiValue}>{courses.length}</h2>
            </div>
            <div style={styles.kpiCard}>
              <span style={styles.kpiLabel}>Avg. Attendance</span>
              <h2 style={styles.kpiValue}>92%</h2>
            </div>
          </div>

          {/* Quick-Action Shortcuts & Recent Activity */}
          <div style={styles.twoColGrid}>
            {/* Quick Actions */}
            <div style={styles.panel}>
              <h4 style={styles.panelTitle}>Quick Actions</h4>
              <div style={styles.quickActionRow}>
                <button
                  style={styles.primaryBtn}
                  onClick={() => setActiveTab("students")}
                >
                  + Add Student
                </button>
                <button
                  style={styles.secondaryBtn}
                  onClick={() => setActiveTab("students")}
                >
                  View Directory
                </button>
                <button
                  style={styles.secondaryBtn}
                  onClick={() => setActiveTab("subjects")}
                >
                  Manage Subjects
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div style={styles.panel}>
              <h4 style={styles.panelTitle}>Recent Activity</h4>
              <ul style={styles.activityList}>
                {activities.map((item, index) => (
                  <li key={index} style={styles.activityItem}>
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS MANAGEMENT */}
      {activeTab === "students" && (
        <div>
          <form onSubmit={handleAddStudent} style={styles.panel}>
            <h4 style={styles.panelTitle}>Add New Student</h4>
            <div style={styles.inputRow}>
              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                style={styles.input}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="Class / Subject Code"
                value={newStudent.course}
                onChange={(e) => setNewStudent({ ...newStudent, course: e.target.value })}
                style={styles.input}
              />
              <button type="submit" style={styles.primaryBtn}>
                Add Student
              </button>
            </div>
          </form>

          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search student directory by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ ...styles.input, width: "100%", margin: "15px 0", boxSizing: "border-box" }}
          />

          {/* Students Table */}
          <div style={styles.panel}>
            {loading ? (
              <p>Loading students...</p>
            ) : (
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Email</th>
                    <th style={styles.th}>Class / Subject</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={styles.td}>No students found.</td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td style={styles.td}>{student.name}</td>
                        <td style={styles.td}>{student.email}</td>
                        <td style={styles.td}>{student.course || "-"}</td>
                        <td style={styles.td}>
                          <button
                            onClick={() => handleDeleteStudent(student.id, student.name)}
                            style={styles.deleteBtn}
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

      {/* TAB 3: SUBJECTS / COURSES MANAGEMENT */}
      {activeTab === "subjects" && (
        <div>
          <form onSubmit={handleAddCourse} style={{ ...styles.panel, marginBottom: "20px" }}>
            <h4 style={styles.panelTitle}>Add New Subject</h4>
            <div style={styles.inputRow}>
              <input
                type="text"
                placeholder="Subject Code (e.g. CS101)"
                value={newCourse.code}
                onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="Subject Title"
                value={newCourse.title}
                onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                style={styles.input}
                required
              />
              <button type="submit" style={styles.primaryBtn}>
                Add Subject
              </button>
            </div>
          </form>

          <div style={styles.panel}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Subject Code</th>
                  <th style={styles.th}>Subject Title</th>
                </tr>
              </thead>
              <tbody>
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan="2" style={styles.td}>No subjects available.</td>
                  </tr>
                ) : (
                  courses.map((course) => (
                    <tr key={course.id}>
                      <td style={styles.td}>{course.code}</td>
                      <td style={styles.td}>{course.title}</td>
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

// Simple inline styles (no external CSS needed)
const styles = {
  shell: { display: "flex", minHeight: "100vh", fontFamily: "Arial, sans-serif", background: "#f4f6f8" },
  sidebar: { width: "220px", background: "#1e293b", color: "#fff", padding: "20px", display: "flex", flexDirection: "column" },
  logo: { margin: "0 0 30px 0", fontSize: "1.4rem", borderBottom: "1px solid #334155", paddingBottom: "15px" },
  navList: { display: "flex", flexDirection: "column", gap: "10px" },
  navBtn: { padding: "10px 15px", textAlign: "left", background: "transparent", color: "#cbd5e1", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "1rem" },
  activeNavBtn: { padding: "10px 15px", textAlign: "left", background: "#2563eb", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "1rem", fontWeight: "bold" },
  mainWrapper: { flex: 1, display: "flex", flexDirection: "column" },
  topNavbar: { height: "60px", background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "0 25px", display: "flex", alignItems: "center", justifyContent: "space-between" },
  adminBadge: { background: "#e0e7ff", color: "#1d4ed8", padding: "6px 12px", borderRadius: "20px", fontSize: "0.85rem", fontWeight: "bold" },
  mainContent: { padding: "25px", flex: 1 },
  kpiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "15px", marginBottom: "25px" },
  kpiCard: { background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #e2e8f0" },
  kpiLabel: { color: "#64748b", fontSize: "0.9rem" },
  kpiValue: { margin: "10px 0 0", fontSize: "1.8rem", color: "#0f172a" },
  twoColGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" },
  panel: { background: "#fff", padding: "20px", borderRadius: "8px", border: "1px solid #e2e8f0" },
  panelTitle: { margin: "0 0 15px 0", color: "#1e293b" },
  quickActionRow: { display: "flex", gap: "10px", flexWrap: "wrap" },
  activityList: { listStyle: "none", padding: 0, margin: 0 },
  activityItem: { padding: "8px 0", borderBottom: "1px solid #f1f5f9", color: "#475569", fontSize: "0.95rem" },
  inputRow: { display: "flex", gap: "10px", flexWrap: "wrap" },
  input: { padding: "9px 12px", border: "1px solid #cbd5e1", borderRadius: "5px", flex: 1, minWidth: "150px" },
  primaryBtn: { padding: "9px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" },
  secondaryBtn: { padding: "9px 16px", background: "#f1f5f9", color: "#1e293b", border: "1px solid #cbd5e1", borderRadius: "5px", cursor: "pointer" },
  deleteBtn: { padding: "5px 10px", background: "#dc2626", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "10px", borderBottom: "2px solid #e2e8f0", color: "#475569" },
  td: { padding: "10px", borderBottom: "1px solid #f1f5f9" },
};