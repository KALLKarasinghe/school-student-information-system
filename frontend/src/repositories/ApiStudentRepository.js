import { Student } from "../models/Student.js";
import { StudentRepository } from "../repositories/StudentRepository.js";
import { ApiClient } from "../services/ApiClient.js";

/**
 * Django REST Framework implementation of StudentRepository.
 * Communicates with /api/students/ endpoints via ApiClient.
 */
export class ApiStudentRepository extends StudentRepository {
  constructor(apiClient = new ApiClient()) {
    super();
    this._api = apiClient;
    this._endpoint = "/students/";
  }

  async getAll(params = {}) {
    const query = {};
    if (params.search) query.search = params.search;
    if (params.grade && params.grade !== "All Grades") query.grade = params.grade;
    if (params.status && params.status !== "All Statuses") query.status = params.status;

    const data = await this._api.get(this._endpoint, query);
    const results = Array.isArray(data) ? data : data?.results ?? [];
    return results.map((item) => Student.fromApi(item));
  }

  async getById(id) {
    const data = await this._api.get(`${this._endpoint}${id}/`);
    return Student.fromApi(data);
  }

  async create(student) {
    const domainStudent =
      student instanceof Student ? student : Student.fromApi(student);
    const created = await this._api.post(
      this._endpoint,
      domainStudent.toApiPayload()
    );
    return Student.fromApi(created);
  }

  async update(id, student) {
    const domainStudent =
      student instanceof Student ? student : Student.fromApi(student);
    const updated = await this._api.patch(
      `${this._endpoint}${id}/`,
      domainStudent.toApiPayload()
    );
    return Student.fromApi(updated);
  }
}
