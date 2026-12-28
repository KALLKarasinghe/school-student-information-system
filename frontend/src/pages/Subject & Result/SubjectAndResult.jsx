import { useState } from "react";
import "./SubjectAndResult.css";

// ---------- Sample data (replace with database data later) ----------
const subjects = [
  { code: "SUB-MATH-10", name: "Mathematics", teacher: "Mr. Ruwan Jayasinghe" },
  { code: "SUB-SCI-10", name: "Science", teacher: "Mrs. Kumari Silva" },
];

const marks = {
  "SUB-MATH-10": [
    { admissionNo: "SH-2026-0142", name: "Nethmi Dilhara Jayawardena", sba: 19, exam: 73 },
    { admissionNo: "SH-2026-0143", name: "Kasun Chamara Perera", sba: 17, exam: 64 },
  ],
  "SUB-SCI-10": [
    { admissionNo: "SH-2026-0142", name: "Nethmi Dilhara Jayawardena", sba: 18, exam: 66 },
    { admissionNo: "SH-2026-0143", name: "Kasun Chamara Perera", sba: 12, exam: 40 },
  ],
};

// ---------- Helpers ----------
// Scale: A (75+), B (65+), C (50+), S (35+), W (<35)
function getGrade(total) {
  if (total >= 75) return "A";
  if (total >= 65) return "B";
  if (total >= 50) return "C";
  if (total >= 35) return "S";
  return "W";
}

function getSummary(code) {
  const list = marks[code] || [];
  if (list.length === 0) return { avg: 0, pass: 0 };
  const totals = list.map((s) => s.sba + s.exam);
  const avg = totals.reduce((a, b) => a + b, 0) / totals.length;
  const passed = totals.filter((t) => t >= 35).length;
  return { avg: avg.toFixed(1), pass: ((passed / totals.length) * 100).toFixed(1) };
}

// ---------- Page ----------
function SubjectAndResult() {
  const [selectedCode, setSelectedCode] = useState(subjects[0].code);
  const [term, setTerm] = useState("2026 · Term 3");
  const [className, setClassName] = useState("Grade 10 — Science A");

  const selectedSubject = subjects.find((s) => s.code === selectedCode);
  const students = marks[selectedCode] || [];

  return (
    <div className="sr-page">
      {/* Subject cards */}
      <div className="sr-subjects">
        {subjects.map((subject) => {
          const summary = getSummary(subject.code);
          const isSelected = subject.code === selectedCode;
          return (
            <button
              key={subject.code}
              className={`sr-subject-card ${isSelected ? "selected" : ""}`}
              onClick={() => setSelectedCode(subject.code)}
            >
              <div className="sr-card-top">
                <span className="sr-code">{subject.code}</span>
                {isSelected && <span className="sr-selected-tag">Selected</span>}
              </div>
              <h3>{subject.name}</h3>
              <p>
                Class Avg: {summary.avg}% · Pass: {summary.pass}%
              </p>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="sr-filters">
        <div className="sr-selects">
          <select value={term} onChange={(e) => setTerm(e.target.value)}>
            <option>2026 · Term 1</option>
            <option>2026 · Term 2</option>
            <option>2026 · Term 3</option>
          </select>

          <select value={className} onChange={(e) => setClassName(e.target.value)}>
            <option>Grade 10 — Science A</option>
            <option>Grade 10 — Science B</option>
          </select>

          <select value={selectedCode} onChange={(e) => setSelectedCode(e.target.value)}>
            {subjects.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <button className="sr-btn-primary">Enter Marks</button>
      </div>

      {/* Marks table */}
      <div className="sr-table-card">
        <div className="sr-table-header">
          <div>
            <h2>
              {term.split("· ")[1]} Assessment Marks — {selectedSubject.name}
            </h2>
            <p>
              {className} · Subject Teacher: {selectedSubject.teacher}
            </p>
          </div>
          <p className="sr-scale">Scale: A (75+), B (65+), C (50+), S (35+), W (&lt;35)</p>
        </div>

        <table>
          <thead>
            <tr>
              <th>Admission No</th>
              <th>Student Name</th>
              <th className="num">SBA (20%)</th>
              <th className="num">Term Exam (80%)</th>
              <th className="num">Total</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const total = student.sba + student.exam;
              const grade = getGrade(total);
              return (
                <tr key={student.admissionNo}>
                  <td className="mono">{student.admissionNo}</td>
                  <td>{student.name}</td>
                  <td className="num">{student.sba}</td>
                  <td className="num">{student.exam}</td>
                  <td className="num total">{total}</td>
                  <td>
                    <span className={`sr-grade grade-${grade}`}>{grade}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SubjectAndResult;