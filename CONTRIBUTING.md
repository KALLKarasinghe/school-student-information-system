# Group Collaboration & Git Workflow Guide

To satisfy our project requirements, **every group member must commit their own code from their own GitHub account** with regular commits throughout the project timeline.

## 1. First-Time Git Setup (Required for Each Member)

Make sure your local Git author details match your GitHub account before making commits:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

## 2. Branching Workflow

Avoid pushing directly to `main` once development starts. Use feature branches:

```bash
# 1. Update main
git checkout main
git pull origin main

# 2. Create a branch for your task
git checkout -b feature/student-crud

# 3. Make small, regular commits as you work
git add .
git commit -m "feat(students): add Student model and serializer"

# 4. Push your branch to GitHub
git push -u origin feature/student-crud
```

Then open a **Pull Request (PR)** on GitHub into `main`, let another teammate review it, and merge.

## 3. Commit Message Convention

Use clear, descriptive commit messages so individual contributions are easy to trace:

- `feat(students): add student search and class filter`
- `fix(api): handle duplicate admission number validation`
- `refactor(ui): extract reusable DataTable component`
- `docs: update API endpoints in README`

## 4. Files Never to Commit

Do **not** commit:
- `.env` or secret keys/passwords
- Virtual environments (`venv/`, `.venv/`)
- `node_modules/`, build outputs (`dist/`, `build/`)
- Local database dumps or `db.sqlite3` (unless the team explicitly decides otherwise)
