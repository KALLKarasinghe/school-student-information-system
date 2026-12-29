import { MOCK_STUDENTS } from "../data/mockStudents.js";
import { Student } from "../models/Student.js";
import { StudentRepository } from "./StudentRepository.js";

/**
 * In-memory mock implementation of StudentRepository for offline/pre-backend development.
 * Polymorphically interchangeable with ApiStudentRepository.
 */
export class MockStudentRepository extends StudentRepository {
  #students;

  constructor(initialData = MOCK_STUDENTS) {
    super();
    this.#students = initialData.map((item) => Student.fromApi(item));
  }

  async #simulateDelay(ms = 120) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getAll() {
    await this.#simulateDelay();
    return this.#students.map((s) => Student.fromApi(s));
  }

  async getById(id) {
    await this.#simulateDelay();
    const found = this.#students.find((s) => String(s.id) === String(id));
    if (!found) {
      const error = new Error("Student record not found.");
      error.status = 404;
      throw error;
    }
    return Student.fromApi(found);
  }

  async create(student) {
    await this.#simulateDelay();
    const candidate = student instanceof Student ? student : Student.fromApi(student);

    const duplicate = this.#students.find(
      (s) => s.admissionNo.toUpperCase() === candidate.admissionNo.toUpperCase()
    );
    if (duplicate) {
      const error = new Error(
        `Admission number ${candidate.admissionNo} already exists.`
      );
      error.status = 400;
      error.fieldErrors = {
        admissionNo: `Admission number ${candidate.admissionNo} is already assigned.`,
      };
      throw error;
    }

    const nextId =
      this.#students.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0) + 1;
    const created = new Student({
      ...candidate,
      id: nextId,
      classroom: candidate.classroom,
      guardian: candidate.guardian,
    });
    this.#students = [created, ...this.#students];
    return Student.fromApi(created);
  }

  async update(id, student) {
    await this.#simulateDelay();
    const index = this.#students.findIndex((s) => String(s.id) === String(id));
    if (index === -1) {
      const error = new Error("Student record not found.");
      error.status = 404;
      throw error;
    }

    const candidate = student instanceof Student ? student : Student.fromApi(student);
    const duplicate = this.#students.find(
      (s) =>
        s.admissionNo.toUpperCase() === candidate.admissionNo.toUpperCase() &&
        String(s.id) !== String(id)
    );
    if (duplicate) {
      const error = new Error(
        `Admission number ${candidate.admissionNo} already exists.`
      );
      error.status = 400;
      error.fieldErrors = {
        admissionNo: `Admission number ${candidate.admissionNo} is already assigned.`,
      };
      throw error;
    }

    const updated = new Student({
      ...candidate,
      id: this.#students[index].id,
      classroom: candidate.classroom,
      guardian: candidate.guardian,
    });
    this.#students[index] = updated;
    return Student.fromApi(updated);
  }
}
