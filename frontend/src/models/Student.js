import { STUDENT_STATUS } from "../utils/constants.js";
import { formatAdmissionNo, getInitials } from "../utils/studentFormatters.js";
import { Classroom } from "./Classroom.js";
import { Guardian } from "./Guardian.js";

/**
 * Domain model encapsulating Student attributes, derived properties, and API mapping.
 * Aligns with the Django Student ORM model while exposing clean UI getters.
 */
export class Student {
  constructor({
    id = null,
    admissionNo = "",
    firstName = "",
    lastName = "",
    dateOfBirth = "",
    gender = "",
    address = "",
    grade = "",
    section = "",
    classroom = null,
    guardianName = "",
    guardianContact = "",
    guardian = null,
    attendancePercentage = null,
    status = STUDENT_STATUS.ACTIVE,
  } = {}) {
    this.id = id;
    this.admissionNo = formatAdmissionNo(admissionNo);
    this.firstName = (firstName || "").trim();
    this.lastName = (lastName || "").trim();
    this.dateOfBirth = dateOfBirth || "";
    this.gender = gender || "";
    this.address = address || "";

    this.classroom =
      classroom instanceof Classroom
        ? classroom
        : classroom
          ? Classroom.fromApi(classroom)
          : new Classroom({ grade, section });

    this.guardian =
      guardian instanceof Guardian
        ? guardian
        : new Guardian({ name: guardianName, phone: guardianContact });

    this.attendancePercentage =
      attendancePercentage === null ||
      attendancePercentage === undefined ||
      attendancePercentage === ""
        ? null
        : Number(attendancePercentage);

    this.status = Object.values(STUDENT_STATUS).includes(status)
      ? status
      : STUDENT_STATUS.ACTIVE;
  }

  get fullName() {
    return [this.firstName, this.lastName].filter(Boolean).join(" ").trim() || "Unnamed Student";
  }

  get initials() {
    return getInitials(this.fullName);
  }

  get grade() {
    return this.classroom.grade;
  }

  get gradeNumber() {
    return this.classroom.gradeNumber;
  }

  get section() {
    return this.classroom.section;
  }

  get gradeClassLabel() {
    return this.classroom.displayLabel;
  }

  get guardianName() {
    return this.guardian.name;
  }

  get guardianContact() {
    return this.guardian.phone;
  }

  get isActive() {
    return this.status === STUDENT_STATUS.ACTIVE;
  }

  /**
   * Case-insensitive match against name, admission number, guardian name, or guardian phone.
   * @param {string} query
   * @returns {boolean}
   */
  matchesSearch(query) {
    const term = (query || "").trim().toLowerCase();
    if (!term) return true;

    const searchable = [
      this.fullName,
      this.admissionNo,
      this.guardian.name,
      this.guardian.phone,
    ];
    return searchable.some((value) => (value || "").toLowerCase().includes(term));
  }

  /**
   * Serializes domain entity to Django REST Framework snake_case payload.
   * @returns {object}
   */
  toApiPayload() {
    return {
      admission_no: this.admissionNo,
      first_name: this.firstName,
      last_name: this.lastName,
      date_of_birth: this.dateOfBirth || null,
      gender: this.gender || "",
      address: this.address || "",
      guardian_name: this.guardian.name,
      guardian_phone: this.guardian.phone,
      classroom: this.classroom.id || {
        grade: this.classroom.grade,
        section: this.classroom.section,
        name: this.classroom.displayLabel,
      },
      attendance_percentage: this.attendancePercentage,
      status: this.status,
    };
  }

  /**
   * Hydrates a Student domain entity from either Django API snake_case or camelCase data.
   * @param {object} raw
   * @returns {Student}
   */
  static fromApi(raw = {}) {
    if (raw instanceof Student) return raw;

    const classroomObj =
      raw.grade || raw.section
        ? new Classroom({
            id:
              (typeof raw.classroom === "object" ? raw.classroom?.id : raw.classroom) ??
              raw.classroom_id ??
              null,
            grade: raw.grade ?? raw.classroom?.grade ?? raw.classroom_grade ?? "",
            section: raw.section ?? raw.classroom?.section ?? raw.classroom_section ?? "",
            name: raw.classroom_name ?? "",
            academicYear: raw.classroom?.academic_year ?? raw.classroom?.academicYear ?? "2026",
            teacher: raw.classroom?.teacher ?? "",
          })
        : raw.classroom && typeof raw.classroom === "object"
          ? Classroom.fromApi(raw.classroom)
          : new Classroom({
              id: typeof raw.classroom === "number" ? raw.classroom : raw.classroom_id ?? null,
              grade: raw.classroom_grade ?? "",
              section: raw.classroom_section ?? "",
              name: raw.classroom_name ?? "",
            });

    return new Student({
      id: raw.id ?? null,
      admissionNo: raw.admission_no ?? raw.admissionNo ?? "",
      firstName: raw.first_name ?? raw.firstName ?? "",
      lastName: raw.last_name ?? raw.lastName ?? "",
      dateOfBirth: raw.date_of_birth ?? raw.dateOfBirth ?? "",
      gender: raw.gender ?? "",
      address: raw.address ?? "",
      classroom: classroomObj,
      guardian: Guardian.fromApi(raw),
      attendancePercentage:
        raw.attendance_percentage ?? raw.attendancePercentage ?? null,
      status: raw.status ?? STUDENT_STATUS.ACTIVE,
    });
  }
}
