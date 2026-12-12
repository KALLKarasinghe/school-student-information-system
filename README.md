# School Student Information System (SIS)

A collaborative full-stack web application built for the **Mini Group Project**, providing a clean and structured system for managing school students, classes, subjects, attendance, and academic records.

## Tech Stack

- **Backend:** Python, Django, Django REST Framework (DRF)
- **Database & ORM:** Django ORM (Foreign Keys & Many-to-Many relationships)
- **Frontend:** React (modern, responsive UI with reusable components & async API calls)

## Repository Structure

```text
school-student-information-system/
├── backend/            # Django + Django REST Framework API & ORM models
├── frontend/           # React frontend (reusable components & dynamic pages)
├── docs/               # ER diagrams, API specs, and project notes
├── .gitignore          # Python/Django, Node/React, IDE, and OS ignore rules
├── CONTRIBUTING.md     # Git workflow & branch guidelines for group members
└── README.md           # Project overview and setup guide
```

## Planned Core Features (5+ Dynamic Pages)

1. **Dashboard Overview** — Real-time summary metrics (total students, classes, subjects, recent activity).
2. **Student Management** — Searchable & filterable student table with add, edit, and delete forms.
3. **Student Detail Profile** — Dynamic detail view showing enrolled classes, attendance history, and grades.
4. **Classes & Subjects Management** — Manage grades/classes, subjects, and teacher/subject assignments.
5. **Attendance & Academic Records** — Record and filter daily attendance and student exam marks/grades.

*(Adjust or expand these modules as agreed by the team.)*

## Planned Database Entities (Django ORM)

- **Student** — Student profile details, admission number, guardian contact, assigned class (`ForeignKey`).
- **Classroom / Grade** — Grade level, section, academic year.
- **Subject** — Subject code, name, linked to classrooms (`ManyToManyField`).
- **Attendance** — Student (`ForeignKey`), date, status (Present / Absent / Late).
- **Grade / ExamResult** — Student (`ForeignKey`), subject (`ForeignKey`), term, score.

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js 18+ and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/KALLKarasinghe/school-student-information-system.git
cd school-student-information-system
```

### 2. Backend Setup (Django)

See [backend/README.md](backend/README.md) for initializing and running the Django REST API server.

### 3. Frontend Setup (React)

See [frontend/README.md](frontend/README.md) for initializing and running the React application.

## Team Members & Contributions

| Name | GitHub Username | Owned Modules / Responsibilities |
| :--- | :--- | :--- |
| Linuka Lithmin | `@KALLKarasinghe` | Repo setup, ... |
| *Member 2* | `@username` | *TBD* |
| *Member 3* | `@username` | *TBD* |
| *Member 4* | `@username` | *TBD* |

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before pushing code. Every group member must commit their own work from their own GitHub account using regular, meaningful commits.
