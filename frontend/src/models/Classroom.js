/**
 * Domain model representing a school ClassRoom entity (maps to Django ClassRoom model).
 */
export class Classroom {
  constructor({
    id = null,
    name = "",
    grade = "",
    section = "",
    academicYear = new Date().getFullYear().toString(),
    teacher = "",
  } = {}) {
    this.id = id;
    this.grade = Classroom.normalizeGrade(grade);
    this.section = Classroom.normalizeSection(section || name);
    this.name = name || this.displayLabel;
    this.academicYear = academicYear;
    this.teacher = teacher;
  }

  /**
   * Normalizes grade input into "Grade X" format.
   * @param {string|number} rawGrade
   * @returns {string}
   */
  static normalizeGrade(rawGrade) {
    if (!rawGrade) return "";
    const text = String(rawGrade).trim();
    if (/^grade\s+/i.test(text)) {
      const num = text.replace(/^grade\s+/i, "").trim();
      return `Grade ${num}`;
    }
    if (/^\d+$/.test(text)) {
      return `Grade ${text}`;
    }
    return text;
  }

  /**
   * Normalizes section input into "Section X" format when a single letter is given.
   * @param {string} rawSection
   * @returns {string}
   */
  static normalizeSection(rawSection) {
    if (!rawSection) return "";
    const text = String(rawSection).trim();
    if (/^[A-Za-z]$/.test(text)) {
      return `Section ${text.toUpperCase()}`;
    }
    return text;
  }

  get gradeNumber() {
    const match = this.grade.match(/\d+/);
    return match ? Number(match[0]) : 0;
  }

  get displayLabel() {
    if (this.grade && this.section) {
      return `${this.grade} · ${this.section}`;
    }
    return this.grade || this.name || "Unassigned";
  }

  static fromApi(raw) {
    if (!raw) return new Classroom();
    if (raw instanceof Classroom) return raw;
    if (typeof raw === "string") {
      const parts = raw.split(/[·-]/).map((p) => p.trim());
      return new Classroom({
        grade: parts[0] || "",
        section: parts[1] || "",
        name: raw,
      });
    }
    return new Classroom({
      id: raw.id ?? null,
      name: raw.name ?? "",
      grade: raw.grade ?? "",
      section: raw.section ?? "",
      academicYear: raw.academic_year ?? raw.academicYear ?? "2026",
      teacher: raw.teacher ?? "",
    });
  }
}
