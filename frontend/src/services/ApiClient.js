import axios from "axios";
import { API_CONFIG } from "../utils/constants.js";

/**
 * Encapsulates Axios HTTP configuration, authentication header injection,
 * and normalized error handling for Django REST Framework endpoints.
 */
export class ApiClient {
  #client;

  constructor(baseURL = API_CONFIG.BASE_URL, timeout = API_CONFIG.TIMEOUT_MS) {
    this.#client = axios.create({
      baseURL,
      timeout,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    this.#client.interceptors.request.use((config) => {
      const token =
        localStorage.getItem("access_token") || localStorage.getItem("token");
      if (token) {
        const prefix = token.includes(".") ? "Bearer" : "Token";
        config.headers.Authorization = `${prefix} ${token}`;
      }
      return config;
    });
  }

  #normalizeError(error) {
    if (!error.response) {
      const networkErr = new Error(
        "Unable to reach the server. Please verify the Django API is running."
      );
      networkErr.status = 0;
      return networkErr;
    }

    const { status, data } = error.response;
    let message = "An unexpected server error occurred.";
    const fieldErrors = {};

    if (status === 401) {
      message = "Authentication required. Please sign in to continue.";
    } else if (status === 403) {
      message = "You do not have permission to perform this action.";
    } else if (status === 404) {
      message = "Requested student record was not found.";
    } else if (status === 400 && data && typeof data === "object") {
      message = data.detail || "Please check the highlighted validation errors.";
      Object.entries(data).forEach(([key, val]) => {
        if (key !== "detail") {
          fieldErrors[key] = Array.isArray(val) ? val.join(" ") : String(val);
        }
      });
    } else if (data?.detail) {
      message = data.detail;
    }

    const normalized = new Error(message);
    normalized.status = status;
    normalized.fieldErrors = fieldErrors;
    return normalized;
  }

  async get(url, params = {}) {
    try {
      const response = await this.#client.get(url, { params });
      return response.data;
    } catch (error) {
      throw this.#normalizeError(error);
    }
  }

  async post(url, payload) {
    try {
      const response = await this.#client.post(url, payload);
      return response.data;
    } catch (error) {
      throw this.#normalizeError(error);
    }
  }

  async patch(url, payload) {
    try {
      const response = await this.#client.patch(url, payload);
      return response.data;
    } catch (error) {
      throw this.#normalizeError(error);
    }
  }
}
