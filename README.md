# TaxLab — NZ Income Tax Calculator

Calculates NZ income tax, ACC levy, and KiwiSaver contributions from an annual salary.

![TaxLab UI](UI.png)

## Running with Docker

Single container — the .NET API serves the React frontend from `wwwroot/`.

```bash
docker-compose up --build
```

- App + API: http://localhost:3000
- Swagger UI: http://localhost:3000/swagger

## Tests

```bash
dotnet test api/
```

## Architecture

**API** (`api/`) — ASP.NET Core (.NET 10), controller + service + repository layers.

- `TaxController` — validates input, delegates to service
- `TaxCalculationService` — pure calculation logic, injected via `ITaxCalculationService`
- Repository pattern for configuration data (`ITaxBandRepository`, `IAccSettingsRepository`, `IKiwiSaverRateRepository`) — currently in-memory, swappable for database persistence
- xUnit tests covering all tax bands, ACC, KiwiSaver, and net pay calculations
- Serves the React SPA from `wwwroot/` in Docker via `UseStaticFiles()` + `MapFallbackToFile`

**Frontend** (`web/`) — React 19 + TypeScript + Vite.

- CSS Modules with CSS custom properties for design tokens
- TanStack Query for API calls with caching
- React Compiler enabled for automatic memoisation
- Strict type-aware ESLint rules (`strictTypeChecked` + `eslint-plugin-react-x`)
