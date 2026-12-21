# Group Collaboration & Git Workflow Guide

To satisfy our project requirements, **every group member must commit their own code from their own GitHub account** with regular commits throughout the project timeline.

## 1. First-Time Git Setup (Required for Each Member)

Make sure your local Git author details match your GitHub account before making commits:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-github-email@example.com"
```

## 2. Branching Workflow (`feature/*` → `develop` → `main`)

Both `main` and `develop` are **protected branches** — direct pushes, force pushes, and branch deletions are blocked. All changes must go through a **Pull Request (PR)** with at least **1 teammate approval**.

- **`main`** — Stable, submission-ready branch (updated from `develop` at milestones and final release).
- **`develop`** — Active integration branch where all completed features are merged and tested together.
- **`feature/<task-name>`** — Individual task branches created **from `develop`**.

```bash
# 1. Switch to develop and pull the latest changes
git checkout develop
git pull origin develop

# 2. Create a feature branch for your assigned issue
git checkout -b feature/frontend-login

# 3. Make small, regular commits as you work
git add .
git commit -m "feat(login): build responsive login form layout"

# 4. Push your feature branch to GitHub
git push -u origin feature/frontend-login
```

Then:
1. Open a **Pull Request (PR)** on GitHub with **base: `develop`** ← **compare: `feature/<your-branch>`**.
2. Link your issue in the PR description (e.g., `Closes #1`).
3. Request **1 teammate** to review and approve your PR.
4. Merge using **"Create a merge commit"** *(avoid Squash and merge so every member's individual commits stay visible in Git history)*.

When a milestone is complete and tested on `develop`, open a PR from **`develop` → `main`**, get 1 approval, and merge.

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
