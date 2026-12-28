/**
 * Abstract repository contract for Student data access.
 * Subclasses (MockStudentRepository, ApiStudentRepository) must implement all methods,
 * enabling polymorphism and Dependency Inversion between UI/service and data sources.
 */
export class StudentRepository {
  /**
   * @param {object} [params]
   * @returns {Promise<import("../models/Student").Student[]>}
   */
  async getAll(params = {}) {
    void params;
    throw new Error("StudentRepository.getAll() must be implemented by a subclass.");
  }

  /**
   * @param {string|number} id
   * @returns {Promise<import("../models/Student").Student>}
   */
  async getById(id) {
    void id;
    throw new Error("StudentRepository.getById() must be implemented by a subclass.");
  }

  /**
   * @param {import("../models/Student").Student} student
   * @returns {Promise<import("../models/Student").Student>}
   */
  async create(student) {
    void student;
    throw new Error("StudentRepository.create() must be implemented by a subclass.");
  }

  /**
   * @param {string|number} id
   * @param {import("../models/Student").Student} student
   * @returns {Promise<import("../models/Student").Student>}
   */
  async update(id, student) {
    void id;
    void student;
    throw new Error("StudentRepository.update() must be implemented by a subclass.");
  }
}
