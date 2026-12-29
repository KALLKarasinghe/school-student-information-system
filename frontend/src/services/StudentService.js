import { Student } from "../models/Student.js";
import { ApiStudentRepository } from "../repositories/ApiStudentRepository.js";
import { MockStudentRepository } from "../repositories/MockStudentRepository.js";
import { API_CONFIG, STUDENT_STATUS } from "../utils/constants.js";

/**
 * Application service encapsulating student directory business logic:
 * repository selection, CRUD orchestration, multi-criteria filtering, sorting and pagination.
 */
export class StudentService {
  #isMockMode;
  #repository;

  constructor(repository = null, { isMockMode = API_CONFIG.USE_MOCK } = {}) {
    this.#isMockMode = Boolean(isMockMode);
    this.#repository =
      repository ||
      (this.#isMockMode
        ? new MockStudentRepository()
        : new ApiStudentRepository());
  }

  get isMockMode() {
    return this.#isMockMode;
  }

  async listStudents(params = {}) {
    return this.#repository.getAll(params);
  }

  async getStudentById(id) {
    return this.#repository.getById(id);
  }

  async createStudent(formData) {
    const student = Student.fromApi(formData);
    return this.#repository.create(student);
  }

  async updateStudent(id, formData) {
    const student = Student.fromApi({ ...formData, id });
    return this.#repository.update(id, student);
  }

  /**
   * Filters students by search query, grade and enrollment status.
   */
  filterStudents(students, { search = "", grade = "All Grades", status = "All Statuses" } = {}) {
    return students.filter((student) => {
      const matchesQuery = student.matchesSearch(search);
      const matchesGrade =
        !grade || grade === "All Grades" || student.grade === grade;
      const matchesStatus =
        !status || status === "All Statuses" || student.status === status;
      return matchesQuery && matchesGrade && matchesStatus;
    });
  }

  /**
   * Sorts students by the requested column key and direction.
   */
  sortStudents(students, sortConfig = { key: "admissionNo", direction: "asc" }) {
    const { key, direction } = sortConfig || {};
    if (!key) return students;

    const factor = direction === "desc" ? -1 : 1;
    return [...students].sort((a, b) => {
      switch (key) {
        case "admissionNo":
          return a.admissionNo.localeCompare(b.admissionNo) * factor;
        case "fullName":
          return a.fullName.localeCompare(b.fullName) * factor;
        case "gradeClass": {
          const gradeDiff = a.gradeNumber - b.gradeNumber;
          if (gradeDiff !== 0) return gradeDiff * factor;
          return a.section.localeCompare(b.section) * factor;
        }
        case "attendancePercentage": {
          const valA = a.attendancePercentage ?? -1;
          const valB = b.attendancePercentage ?? -1;
          return (valA - valB) * factor;
        }
        case "status":
          return a.status.localeCompare(b.status) * factor;
        default:
          return 0;
      }
    });
  }

  /**
   * Slices a sorted/filtered student list for the requested page and page size.
   */
  paginateStudents(students, page = 1, pageSize = 10) {
    const totalItems = students.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const startIndex = (safePage - 1) * pageSize;
    const items = students.slice(startIndex, startIndex + pageSize);

    return {
      items,
      page: safePage,
      pageSize,
      totalItems,
      totalPages,
      startItem: totalItems === 0 ? 0 : startIndex + 1,
      endItem: Math.min(startIndex + pageSize, totalItems),
    };
  }

  /**
   * Counts active students in a collection.
   */
  countActiveStudents(students) {
    return students.filter((s) => s.status === STUDENT_STATUS.ACTIVE).length;
  }
}

export const studentService = new StudentService();
