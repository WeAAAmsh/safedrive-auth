# SafeDrive - Driver & Fleet Safety Platform

## Technologies
Angular, ASP.NET Core (.NET 10), Entity Framework Core, PostgreSQL, JWT, BCrypt, SMTP.

## Run
1. Copy `backend/SafeDrive.Api/appsettings.Example.json` to `appsettings.json` and fill in your values.
2. `dotnet ef database update --project backend/SafeDrive.Infra --startup-project backend/SafeDrive.Api`
3. `dotnet run --project backend/SafeDrive.Api`
4. `cd frontend && npm install && ng serve`
5. For local email testing: `smtp4dev --smtpport 2525`

## Environment variables
`ConnectionStrings__DefaultConnection`, `Jwt__Key`, `Jwt__Issuer`, `Jwt__Audience`, `Smtp__Host`, `Smtp__Port`, `Smtp__Username`, `Smtp__Password`, `Smtp__FromEmail`, `Smtp__FromName`, `Frontend__ResetPasswordUrl`, `SEED_PASSWORD` (optional, for seeded test accounts)