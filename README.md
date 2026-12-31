# SafeDrive — Auth & Portal Frontend

Angular standalone frontend for **SafeDrive** (driver & fleet safety portal), integrated with an ASP.NET Core (.NET 10) and PostgreSQL backend.

## Key Features

- Modular standalone components with separated `.html`, `.css`, and `.ts` files (`Home`, `Login`, `Register`, `MyHome`, and `Admin` layout).
- Role-aware navigation and protected routes (`/`, `/login`, `/register`, `/my-home`, `/admin`).
- Global **Light / Dark Mode** via `ThemeService`, persisted in `localStorage` (`safedrive_theme`) and synced with `prefers-color-scheme`, `data-theme`, `dark-theme`, and `data-bs-theme`.

## Project Structure (Frontend)

- `src/app/Core/services/theme.service.ts` — Centralized theme state management.
- `src/app/Layout/header/` — Shared navigation bar and theme switcher.
- `src/app/pages/home/` — SafeDrive landing overview and live snapshot preview.
- `src/app/pages/login/` & `register/` — Authentication forms and flows.
- `src/app/pages/my-home/` — Driver portal view.
- `src/styles.css` — Global theme overrides and shared styling.

## Running Locally

```bash
cd frontend
npm install
ng serve
Notes
Snapshot metrics shown on the landing page are illustrative UI placeholders.

Ensure backend API URLs and CORS settings match your local .NET 10 / PostgreSQL environment.
```
