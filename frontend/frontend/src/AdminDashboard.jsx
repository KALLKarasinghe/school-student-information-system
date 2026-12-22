import React, { useState, useEffect } from "react";

// Django backend base URL eka (backend eka run weddi me port eka check karanna)
const API_URL = "http://127.0.0.1:8000/api";

export default function AdminDashboard() {
  // Active tab eka track karanna ('overview', 'students', 'courses')
  const [activeTab, setActiveTab] = useState("overview");

  // Backend eken ena data store karanna states
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  // Add student form data
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    course: "",
  });

  // Add course form data
  const [newCourse, setNewCourse] = useState({
    code: "",
    title: "",
  });

  // Page eka load weddima backend eken data fetch karagannawa
  useEffect(() => {
    fetchStudents();
    fetchCourses();
  }, []);

  // --- FUNCTION 1 & 2: Fetch Students (Django API eken) ---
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

  // --- Fetch Courses ---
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
    e.preventDefault(); // Page eka reload wena eka nawattanawa
    if (!newStudent.name || !newStudent.email) return;

    try {
      const response = await fetch(`${API_URL}/students/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newStudent),
      });

      if (response.ok) {
        const createdStudent = await response.json();
        setStudents([...students, createdStudent]); // List eka update karanawa
        setNewStudent({ name: "", email: "", course: "" }); // Form eka clear karanawa
      }
    } catch (error) {
      console.error("Error adding student:", error);
    }
  };

  // --- FUNCTION 4: Delete Student ---
  const handleDeleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      const response = await fetch(`${API_URL}/students/${id}/`, {
        method: "DELETE",
      });

      if (response.ok) {
        // Delete karapu student wa table eken ain karanawa
        setStudents(students.filter((student) => student.id !== id));
      }
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  };

  // --- FUNCTION 5: Add New Course ---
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
        setNewCourse({ code: "", title: "" });
      }
    } catch (error) {
      console.error("Error adding course:", error);
    }
  };

  // Search box eke type karana widihata students la filter karanawa
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>SIS Admin Dashboard</h1>

      {/* Navigation Tabs */}
      <div style={styles.tabBar}>
        <button
          style={activeTab === "overview" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          style={activeTab === "students" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("students")}
        >
          Students ({students.length})
        </button>
        <button
          style={activeTab === "courses" ? styles.activeTab : styles.tab}
          onClick={() => setActiveTab("courses")}
        >
          Courses ({courses.length})
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <h3>Total Students</h3>
            <p style={styles.statNumber}>{students.length}</p>
          </div>
          <div style={styles.card}>
            <h3>Total Courses</h3>
            <p style={styles.statNumber}>{courses.length}</p>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS MANAGEMENT */}
      {activeTab === "students" && (
        <div>
          {/* Add Student Form */}
          <form onSubmit={handleAddStudent} style={styles.form}>
            <h3>Add New Student</h3>
            <div style={styles.inputRow}>
              <input
                type="text"
                placeholder="Student Name"
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
                style={styles.input}
                required
              />
              <input
                type="email"
                placeholder="Email Address"
                value={newStudent.email}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, email: e.target.value })
                }
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="Course Code (e.g. CS101)"
                value={newStudent.course}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, course: e.target.value })
                }
                style={styles.input}
              />
              <button type="submit" style={styles.primaryBtn}>
                Add Student
              </button>
            </div>
          </form>

          {/* Search Filter */}
          <input
            type="text"
            placeholder="Search students by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ ...styles.input, width: "100%", marginBottom: "15px" }}
          />

          {/* Students Table */}
          {loading ? (
            <p>Loading students...</p>
          ) : (
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Course</th>
                  <th style={styles.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={styles.td}>
                      No students found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td style={styles.td}>{student.name}</td>
                      <td style={styles.td}>{student.email}</td>
                      <td style={styles.td}>{student.course || "-"}</td>
                      <td style={styles.td}>
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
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
      )}

      {/* TAB 3: COURSES MANAGEMENT */}
      {activeTab === "courses" && (
        <div>
          <form onSubmit={handleAddCourse} style={styles.form}>
            <h3>Add New Course</h3>
            <div style={styles.inputRow}>
              <input
                type="text"
                placeholder="Course Code (e.g. CS101)"
                value={newCourse.code}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, code: e.target.value })
                }
                style={styles.input}
                required
              />
              <input
                type="text"
                placeholder="Course Title"
                value={newCourse.title}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, title: e.target.value })
                }
                style={styles.input}
                required
              />
              <button type="submit" style={styles.primaryBtn}>
                Add Course
              </button>
            </div>
          </form>

          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Course Code</th>
                <th style={styles.th}>Course Title</th>
              </tr>
            </thead>
            <tbody>
              {courses.length === 0 ? (
                <tr>
                  <td colSpan="2" style={styles.td}>
                    No courses available.
                  </td>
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
      )}
    </div>
  );
}

// Simple inline styles (CSS file ekak nathuwa wada karanna)
const styles = {
  container: { maxWidth: "900px", margin: "20px auto", padding: "20px", fontFamily: "Arial, sans-serif" },
  header: { marginBottom: "20px", color: "#222" },
  tabBar: { display: "flex", gap: "10px", marginBottom: "20px", borderBottom: "2px solid #eee", paddingBottom: "10px" },
  tab: { padding: "10px 18px", border: "none", background: "#f0f0f0", cursor: "pointer", borderRadius: "5px" },
  activeTab: { padding: "10px 18px", border: "none", background: "#2563eb", color: "#fff", cursor: "pointer", borderRadius: "5px" },
  cardGrid: { display: "flex", gap: "20px" },
  card: { flex: 1, padding: "20px", border: "1px solid #ddd", borderRadius: "8px", textAlign: "center" },
  statNumber: { fontSize: "2rem", fontWeight: "bold", color: "#2563eb", margin: "10px 0 0" },
  form: { background: "#f9f9f9", padding: "15px", borderRadius: "8px", marginBottom: "20px" },
  inputRow: { display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" },
  input: { padding: "8px 12px", border: "1px solid #ccc", borderRadius: "4px", flex: 1, minWidth: "150px" },
  primaryBtn: { padding: "8px 16px", background: "#2563eb", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  deleteBtn: { padding: "5px 10px", background: "#dc2626", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse", marginTop: "10px" },
  th: { textAlign: "left", padding: "10px", borderBottom: "2px solid #ddd", background: "#f4f4f4" },
  td: { padding: "10px", borderBottom: "1px solid #eee" },
};