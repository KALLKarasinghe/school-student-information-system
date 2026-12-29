import { useEffect, useRef, useState } from "react";
import { MOCK_CLASSES } from "../../data/mockClasses";
import { studentService } from "../../services/StudentService";
import { GRADE_OPTIONS } from "../../utils/constants";
import "./ClassManagement.css";

const EMPTY_FORM = {
    grade: "Grade 6",
    stream: "",
    section: "A",
    teacher: "",
    room: "",
    medium: "English",
    capacity: 40,
};

function Modal({ title, onClose, children }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog.open) dialog.showModal();
    }, []);

    return (
        <dialog ref={ref} className="cm-dialog" onClose={onClose} aria-label={title}>
            <div className="cm-dialog-head">
                <h2>{title}</h2>
                <button type="button" className="cm-close" onClick={onClose} aria-label="Close">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </div>
            {children}
        </dialog>
    );
}

function CreateClassForm({ classes, onCreate, onCancel }) {
    const [form, setForm] = useState(EMPTY_FORM);
    const [error, setError] = useState("");

    const update = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
        setError("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const stream = form.stream.trim();
        const teacher = form.teacher.trim();
        const room = form.room.trim();
        if (!teacher || !room) {
            setError("Enter the class teacher and the room.");
            return;
        }

        const number = form.grade.replace("Grade ", "").padStart(2, "0");
        const code = `CLS-${number}${form.section}`;
        if (classes.some((item) => item.code === code)) {
            setError(`${code} already exists. Choose another grade or section.`);
            return;
        }

        onCreate({
            code,
            grade: form.grade,
            stream: stream ? `${stream} ${form.section}` : `Section ${form.section}`,
            section: `Section ${form.section}`,
            teacher,
            room,
            medium: form.medium,
            enrolled: 0,
            capacity: Number(form.capacity),
        });
    };

    return (
        <form className="cm-form" onSubmit={handleSubmit}>
            <label>
                Grade
                <select name="grade" value={form.grade} onChange={update}>
                    {GRADE_OPTIONS.slice(1).map((grade) => (
                        <option key={grade}>{grade}</option>
                    ))}
                </select>
            </label>
            <label>
                Section
                <select name="section" value={form.section} onChange={update}>
                    {["A", "B", "C", "D", "E"].map((section) => (
                        <option key={section}>{section}</option>
                    ))}
                </select>
            </label>
            <label className="cm-wide">
                Stream (optional)
                <input name="stream" value={form.stream} onChange={update} placeholder="Science" />
            </label>
            <label className="cm-wide">
                Class teacher
                <input name="teacher" value={form.teacher} onChange={update} required />
            </label>
            <label>
                Room
                <input name="room" value={form.room} onChange={update} required />
            </label>
            <label>
                Capacity
                <input type="number" name="capacity" min="1" max="60" value={form.capacity} onChange={update} required />
            </label>
            <label className="cm-wide">
                Medium
                <select name="medium" value={form.medium} onChange={update}>
                    <option>English</option>
                    <option>Sinhala</option>
                    <option>Tamil</option>
                </select>
            </label>

            {error && <p className="cm-error cm-wide" role="alert">{error}</p>}

            <div className="cm-form-actions cm-wide">
                <button type="button" className="cm-btn-outline" onClick={onCancel}>Cancel</button>
                <button type="submit" className="cm-btn-primary">Create Class</button>
            </div>
        </form>
    );
}

function Roster({ classroom }) {
    const [students, setStudents] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        studentService
            .listStudents()
            .then((all) => {
                if (!active) return;
                setStudents(
                    all.filter((s) => s.grade === classroom.grade && s.section === classroom.section)
                );
            })
            .catch(() => active && setError("Could not load students. Close this and try again."));
        return () => {
            active = false;
        };
    }, [classroom]);

    if (error) return <p className="cm-error" role="alert">{error}</p>;
    if (!students) return <p>Loading students…</p>;
    if (students.length === 0) return <p>No student records for this class yet.</p>;

    return (
        <ul className="cm-roster">
            {students.map((student) => (
                <li key={student.id}>
                    <span>{student.fullName}</span>
                    <code>{student.admissionNo}</code>
                </li>
            ))}
        </ul>
    );
}

export default function ClassManagement() {
    const [classes, setClasses] = useState(MOCK_CLASSES);
    const [gradeFilter, setGradeFilter] = useState("All Grades");
    const [creating, setCreating] = useState(false);
    const [rosterClass, setRosterClass] = useState(null);
    const [notice, setNotice] = useState("");

    const visible = classes.filter(
        (item) => gradeFilter === "All Grades" || item.grade === gradeFilter
    );
    const teacherCount = new Set(classes.map((item) => item.teacher)).size;
    const studentCount = classes.reduce((sum, item) => sum + item.enrolled, 0);

    const handleCreate = (newClass) => {
        setClasses([...classes, newClass]);
        setGradeFilter("All Grades");
        setCreating(false);
        setNotice(`${newClass.code} created.`);
    };

    return (
        <section className="cm-page">
            <header className="cm-header">
                <div>
                    <h1 className="cm-title">Classes &amp; Teacher Assignments</h1>
                    <p className="cm-subtitle">
                        {classes.length} active classes · {teacherCount} assigned teachers ·{" "}
                        {studentCount.toLocaleString()} enrolled students
                    </p>
                </div>
                <div className="cm-toolbar">
                    <select
                        className="cm-select"
                        value={gradeFilter}
                        onChange={(event) => setGradeFilter(event.target.value)}
                        aria-label="Filter by grade"
                    >
                        {GRADE_OPTIONS.map((grade) => (
                            <option key={grade} value={grade}>
                                {grade === "All Grades" ? "All Grades (6–13)" : grade}
                            </option>
                        ))}
                    </select>
                    <button type="button" className="cm-btn-primary" onClick={() => setCreating(true)}>
                        <span className="material-symbols-outlined">add</span>
                        Create Class
                    </button>
                </div>
            </header>

            <p className="cm-notice" role="status">{notice}</p>

            {visible.length === 0 ? (
                <p className="cm-empty">No classes in {gradeFilter} yet. Use Create Class to add one.</p>
            ) : (
                <div className="cm-grid">
                    {visible.map((item) => (
                        <article key={item.code} className="cm-card">
                            <div className="cm-card-top">
                                <span className="cm-code">{item.code}</span>
                                <span className="cm-capacity" title="Enrolled / capacity">
                                    {item.enrolled} / {item.capacity}
                                </span>
                            </div>
                            <h2 className="cm-name">{item.grade} — {item.stream}</h2>
                            <p className="cm-teacher">Class Teacher: {item.teacher}</p>
                            <div className="cm-meta">
                                <span>
                                    <span className="material-symbols-outlined">location_on</span>
                                    {item.room}
                                </span>
                                <span>
                                    <span className="material-symbols-outlined">translate</span>
                                    {item.medium} Medium
                                </span>
                            </div>
                            <div className="cm-actions">
                                <button type="button" className="cm-btn-outline" onClick={() => setRosterClass(item)}>
                                    View Roster
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {creating && (
                <Modal title="Create Class" onClose={() => setCreating(false)}>
                    <CreateClassForm classes={classes} onCreate={handleCreate} onCancel={() => setCreating(false)} />
                </Modal>
            )}
            {rosterClass && (
                <Modal title={`${rosterClass.code} Roster`} onClose={() => setRosterClass(null)}>
                    <Roster classroom={rosterClass} />
                </Modal>
            )}
        </section>
    );
}