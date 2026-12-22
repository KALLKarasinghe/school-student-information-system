# Student Directory Module — Architecture & OOP Guide

**Module:** Student Directory (All Enrolled Students)  
**Author:** Malshi Navodya (`@malshi1014`)  
**Branch:** `feature/frontend-student-directory`  
**Target Branch:** `develop`

---

## 1. Layered Frontend Architecture

The Student Directory module follows a **layered architecture** that separates UI rendering, state management, business logic, data access, and domain entities:

```text
React Pages & Reusable UI Components (Presentation Layer)
   └── Custom Hook: useStudents (State & UI Orchestration)
         └── Service Layer: StudentService (Business Logic: Filter, Sort, Paginate, CRUD)
               └── Repository Contract: StudentRepository (Abstract Interface)
                     ├── MockStudentRepository (In-memory mock data for dev)
                     └── ApiStudentRepository (Django REST via ApiClient / Axios)
                           └── Domain Models: Student, Classroom, Guardian
```

---

## 2. Component & Module Responsibilities

### Domain Models (`frontend/src/models/`)
- **`Student.js`**: Encapsulates student properties (`id`, `admissionNo`, `firstName`, `lastName`, `dateOfBirth`, `gender`, `address`, `attendancePercentage`, `status`), composes `Classroom` and `Guardian`, and provides computed getters (`fullName`, `initials`, `gradeClassLabel`, `isActive`) and serialization (`Student.fromApi()`, `toApiPayload()`).
- **`Classroom.js`**: Encapsulates `id`, `name`, `grade`, `section`, `academicYear`, and `teacher`, normalizing grade/section labels (`Grade 10 · Section A`).
- **`Guardian.js`**: Encapsulates `name`, `phone`, and `relationship`, with graceful fallback getters (`displayName`, `displayPhone`).

### Repository & Service Layer (`frontend/src/repositories/`, `frontend/src/services/`)
- **`StudentRepository.js`**: Abstract base class defining `getAll()`, `getById()`, `create()`, and `update()`.
- **`MockStudentRepository.js`**: Subclass of `StudentRepository` operating on `MOCK_STUDENTS` (24 records across Grades 6–13) with duplicate admission number validation.
- **`ApiStudentRepository.js`**: Subclass of `StudentRepository` communicating with Django REST Framework (`/api/students/`, `/api/students/:id/`) via `ApiClient`.
- **`ApiClient.js`**: Wraps `axios` with base URL configuration (`VITE_API_BASE_URL`), auth token header injection (`Bearer` / `Token`), and normalized HTTP error handling (`400`, `401`, `403`, `404`, `500`, network errors).
- **`StudentService.js`**: Accepts any `StudentRepository` implementation via constructor injection, coordinating CRUD operations, multi-criteria filtering, sorting, and pagination.

### Hooks & Utilities (`frontend/src/hooks/`, `frontend/src/utils/`)
- **`useStudents.js`**: Manages `loading`, `error`, `search`, `grade`, `status`, `sortConfig`, `page`, and `pageSize` state, automatically resetting to page 1 when filters change.
- **`constants.js`**, **`studentFormatters.js`**, **`studentValidators.js`**: Centralized constants, initials/attendance/admission formatters, and form validation rules.

### UI Components & Pages (`frontend/src/components/`, `frontend/src/pages/`)
- **`SidebarLayout.jsx`**: Deep Navy (`#0F1B3D`) sidebar navigation with responsive mobile drawer and data-mode indicator (`Mock Data Mode` vs `Django API Mode`).
- **`DataTable.jsx`**: Generic sortable table with `aria-sort` accessibility and horizontal scroll support.
- **`SearchInput.jsx`**, **`FilterDropdown.jsx`**, **`StudentAvatar.jsx`**, **`StatusBadge.jsx`**, **`Pagination.jsx`**: Reusable, single-responsibility UI components.
- **`StudentDirectoryPage.jsx`**: Main directory page (`All Enrolled Students`) with KPI count, 3-way filter bar, 7-column sortable table, and pagination.
- **`StudentProfilePage.jsx`**: Read-only profile view for `/students/:id`.
- **`StudentFormPage.jsx`**: Shared create/edit form for `/students/new` and `/students/:id/edit`.

---

## 3. OOP & SOLID Principles Demonstrated

| Principle | Where Demonstrated |
|---|---|
| **Encapsulation** | `Student`, `Classroom`, `Guardian`, and `ApiClient` hide internal representation and HTTP/mapping details behind clean methods and getters. |
| **Abstraction** | `StudentRepository` defines the data-access contract so React components and `StudentService` never depend on Axios or mock arrays directly. |
| **Inheritance** | `MockStudentRepository` and `ApiStudentRepository` both extend `StudentRepository`. |
| **Polymorphism** | `StudentService` interacts with `this._repository` (`getAll`, `getById`, `create`, `update`) identically regardless of whether it is `MockStudentRepository` or `ApiStudentRepository`. |
| **Single Responsibility (SRP)** | UI rendering, state hooks, business logic (`StudentService`), HTTP transport (`ApiClient`), and validation (`studentValidators.js`) are each isolated in dedicated modules. |
| **Dependency Inversion (DIP)** | `StudentService` depends on the `StudentRepository` abstraction rather than concrete data-fetching code. |

---

## 4. Expected Django REST API Contract

> **Note:** On `develop`, `backend/` currently contains only `backend/README.md`. The frontend is configured to run in Mock Data Mode by default and switch to Django API Mode when `VITE_USE_MOCK_API=false` and `VITE_API_BASE_URL` are set.

| Operation | Method & Endpoint | Notes |
|---|---|---|
| List / Search / Filter | `GET /api/students/?search=&grade=&status=` | Returns list or DRF paginated `{ results: [...] }` |
| Retrieve Student | `GET /api/students/:id/` | Returns single student object |
| Create Student | `POST /api/students/` | Validates unique `admission_no` and `classroom` FK |
| Update Student | `PATCH /api/students/:id/` | Partial or full update |

### Expected JSON Payload (`snake_case`)
```json
{
  "id": 1,
  "admission_no": "SH-2026-0001",
  "first_name": "Nethmi",
  "last_name": "Jayawardena",
  "date_of_birth": "2010-03-14",
  "gender": "Female",
  "address": "42 Temple Road, Maharagama",
  "guardian_name": "Saman Jayawardena",
  "guardian_phone": "+94 77 412 8891",
  "classroom": {
    "id": 10,
    "grade": "Grade 10",
    "section": "Section A",
    "name": "Grade 10 · Section A",
    "academic_year": "2026"
  },
  "attendance_percentage": 96.4,
  "status": "Active"
}
```
