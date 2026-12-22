# React + Vite

The School Student Information System frontend is built with React and Vite.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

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
