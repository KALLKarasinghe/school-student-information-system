import { MOCK_STUDENTS } from "../data/mockStudents.js";
import { Student } from "../models/Student.js";
import { StudentRepository } from "./StudentRepository.js";

/**
 * In-memory mock implementation of StudentRepository for offline/pre-backend development.
 * Polymorphically interchangeable with ApiStudentRepository.
 */
export class MockStudentRepository extends StudentRepository {
  constructor(initialData = MOCK_STUDENTS) {
    super();
    this._students = initialData.map((item) => Student.fromApi(item));
  }

  async _simulateDelay(ms = 120) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async getAll() {
    await this._simulateDelay();
    return this._students.map((s) => Student.fromApi(s));
  }

  async getById(id) {
    await this._simulateDelay();
    const found = this._students.find((s) => String(s.id) === String(id));
    if (!found) {
      const error = new Error("Student record not found.");
      error.status = 404;
      throw error;
    }
    return Student.fromApi(found);
  }

  async create(student) {
    await this._simulateDelay();
    const candidate = student instanceof Student ? student : Student.fromApi(student);

    const duplicate = this._students.find(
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
      this._students.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0) + 1;
    const created = new Student({
      ...candidate,
      id: nextId,
      classroom: candidate.classroom,
      guardian: candidate.guardian,
    });
    this._students = [created, ...this._students];
    return Student.fromApi(created);
  }

  async update(id, student) {
    await this._simulateDelay();
    const index = this._students.findIndex((s) => String(s.id) === String(id));
    if (index === -1) {
      const error = new Error("Student record not found.");
      error.status = 404;
      throw error;
    }

    const candidate = student instanceof Student ? student : Student.fromApi(student);
    const duplicate = this._students.find(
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
      id: this._students[index].id,
      classroom: candidate.classroom,
      guardian: candidate.guardian,
    });
    this._students[index] = updated;
    return Student.fromApi(updated);
  }
}
