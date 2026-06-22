# TaxLab — NZ Income Tax Calculator

Calculates NZ income tax, ACC levy, and KiwiSaver contributions from an annual salary.

## Running with Docker

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- API: http://localhost:5001
- Swagger UI: http://localhost:5001/swagger

> **macOS note:** Port 5000 is reserved by AirPlay. The compose file maps the API to port 5001.

## Running locally

**API** (.NET 10 required):

```bash
dotnet run --project api/TaxLab.Api
```

API runs on http://localhost:5244 by default.  
Swagger UI: http://localhost:5244/swagger

**Frontend** (Node.js required):

```bash
cd web
VITE_API_URL=http://localhost:5244 npm run dev
```

Frontend runs on http://localhost:5173.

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

**Frontend** (`web/`) — React 19 + TypeScript + Vite.

- CSS Modules with CSS custom properties for design tokens
- TanStack Query for API calls with caching
- React Compiler enabled for automatic memoisation
- Strict type-aware ESLint rules (`strictTypeChecked` + `eslint-plugin-react-x`)
