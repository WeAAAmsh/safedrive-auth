# SafeDrive - Driver & Fleet Safety Platform

Full-stack academic project with Angular standalone frontend and ASP.NET Core (.NET 10) + PostgreSQL backend.

## Key Features
- Modular Angular standalone components (Home, Login, Register, MyHome, Admin).
- Role-aware navigation and protected routes (/, /login, /register, /my-home, /admin).
- Global Light / Dark Mode via ThemeService persisted in localStorage (safedrive_theme).
- Backend API (backend/SafeDrive-05.slnx) with SafeDrive.Api, SafeDrive.Core, SafeDrive.Infra, SignalR, Hangfire, and EF Core migrations.

## Running Locally
```bash
cd frontend && npm install && ng serve
cd backend && dotnet restore && dotnet run --project SafeDrive.Api
``` 

## Notes
- Snapshot metrics on the landing page are illustrative UI placeholders.
- See frontend/README.md for Angular CLI scaffolding commands.
