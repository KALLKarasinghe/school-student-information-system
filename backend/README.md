# Backend — Python Django & Django REST Framework

This directory will hold the Django backend application.

## Architecture Guidelines

- Use **Django ORM** strictly for all database operations (models, ForeignKey/ManyToMany relationships, QuerySets).
- Expose clean **REST API** endpoints using Django REST Framework (`serializers.py`, `views.py`, `urls.py`).
- Separate business logic cleanly into domain apps (e.g., `students`, `academics`, `attendance`).

## Suggested Initialization Steps

```bash
cd backend
python -m venv venv

# Windows PowerShell
.\venv\Scripts\Activate.ps1
# macOS / Linux
# source venv/bin/activate

pip install django djangorestframework django-cors-headers
django-admin startproject config .
pip freeze > requirements.txt
```
