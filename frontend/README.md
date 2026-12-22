# Frontend — React

The School Student Information System login page is built with React and Vite.

## UI Guidelines

- Build with **modern reusable components** (e.g., `Navbar`, `DataTable`, `SearchBar`, `Modal`, `FormInput`).
- Keep the layout clean and **responsive** across desktop and mobile screens.
- Fetch and mutate data asynchronously via the Django REST API (`fetch` or `axios`) without full page reloads.

## Setup

```bash
npm install
npm run dev
```

Vite prints the local URL after the development server starts. Create a production
build with `npm run build`.

## Authentication status

The backend directory currently contains setup guidance only and does not provide
an authentication endpoint. The login page therefore calls the isolated
`src/services/authService.js` placeholder, which intentionally reports that
sign-in is unavailable and never authenticates or redirects a user. Replace this
service with the agreed backend API call once that endpoint is implemented.
