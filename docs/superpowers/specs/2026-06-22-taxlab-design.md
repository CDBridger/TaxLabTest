# TaxLab — Design Spec

**Date:** 2026-06-22
**Source:** TaxLab Technical Test 2025 (https://github.com/TaxLabOnline/TaxLab.TechnicalTest.2025)

---

## Overview

A monorepo containing a .NET 10 Web API and a Vite + React + TypeScript frontend. The user enters their annual NZ salary and receives a breakdown of income tax (by band), ACC levy, KiwiSaver contribution, and net take-home pay. ACC and KiwiSaver are both optional. All figures can be viewed across five pay periods.

---

## Monorepo Structure

```
TaxLab/
├── docker-compose.yml
├── api/
│   ├── TaxLab.Api/
│   │   ├── Controllers/
│   │   ├── Services/
│   │   ├── Models/
│   │   └── Program.cs
│   ├── TaxLab.Tests/
│   └── Dockerfile
└── web/
    ├── src/
    └── Dockerfile
```

- Root `docker-compose.yml` wires both services together
- API runs on port 5000, web app on port 3000
- Web container receives the API base URL as a build-time env var (`VITE_API_URL`)

---

## API Design

**Stack:** ASP.NET Core (.NET 10), controller + service layer, xUnit tests

**Endpoint:** `POST /api/tax/calculate`

### Request

```json
{
  "annualSalary": 60000,
  "includeAcc": true,
  "kiwiSaverRate": 0.03
}
```

- `annualSalary`: required, decimal
- `includeAcc`: required, boolean
- `kiwiSaverRate`: optional (null = opted out); valid values: 0.03, 0.04, 0.06, 0.08, 0.10

### Response

```json
{
  "grossAnnual": 60000,
  "tax": {
    "bands": [
      { "from": 0, "to": 14000, "rate": 0.115, "amount": 1610 },
      { "from": 14000, "to": 48000, "rate": 0.21, "amount": 7140 },
      { "from": 48000, "to": 70000, "rate": 0.315, "amount": 3780 },
      { "from": 60000, "to": null, "rate": 0.355, "amount": 0 }
    ],
    "total": 12530
  },
  "acc": 960,
  "kiwiSaver": 1800,
  "netAnnual": 44710
}
```

- `acc` is `null` when `includeAcc` is false
- `kiwiSaver` is `null` when `kiwiSaverRate` is null
- `netAnnual` = grossAnnual − tax.total − (acc ?? 0) − (kiwiSaver ?? 0)

### Business Rules (implemented in `TaxCalculationService`)

**Tax bands (NZ 2024/25):**

| Band | Rate |
|------|------|
| $0 – $14,000 | 11.5% |
| $14,000 – $48,000 | 21% |
| $48,000 – $70,000 | 31.5% |
| $70,000+ | 35.5% |

- If `annualSalary` ≤ 0: all amounts are 0, return early
- **ACC:** 1.60% earner's levy on earnings up to $142,283 (2024/25 rate). Only calculated when `includeAcc` is true.
- **KiwiSaver:** employee rate × gross salary. Only calculated when `kiwiSaverRate` is non-null.
- All amounts rounded to 2 decimal places.

### Architecture

- `TaxController` — validates request, delegates to service, returns response
- `TaxCalculationService` — pure calculation logic, no I/O
- `TaxCalculationRequest` / `TaxCalculationResponse` / `TaxBand` — DTOs and domain models
- CORS configured to allow the frontend origin in development

### Tests (xUnit)

Test cases targeting `TaxCalculationService` directly:

- Zero salary → all zeros
- Negative salary → all zeros
- Salary within band 1 only ($10,000)
- Salary spanning bands 1–2 ($30,000)
- Salary spanning bands 1–3 ($60,000) → reference case: $12,530 total tax
- Salary spanning all 4 bands ($100,000)
- ACC included vs excluded
- ACC cap applied correctly (salary > $142,283)
- KiwiSaver opted in at each valid rate (3/4/6/8/10%)
- KiwiSaver opted out → null in response
- Net annual calculation with all deductions active
- Net annual calculation with no optional deductions

---

## Frontend Design

**Stack:** Vite + React + TypeScript

### Layout

Centred widget on a dark background. Single self-contained card — inputs and results together.

**Visual style:** Dark mode — near-black (`#111827`) card on `#0a0f1e` background, blue (`#3b82f6`) accents, coloured values (red for tax, amber for deductions, green for take-home).

### Components

```
App
└── TaxWidget
    ├── SalaryInput
    ├── OptionsRow
    │   ├── KiwiSaverToggle (checkbox + rate dropdown, dropdown only visible when checked)
    │   └── AccToggle (checkbox only)
    ├── PeriodSelector (dropdown: Annual / Monthly / Fortnightly / Weekly / Hourly)
    └── ResultsBreakdown
        └── TaxBandDetail (always-visible, indented under income tax row)
```

### Behaviour

- Calculation triggers on input change via a debounced call to the API (300ms debounce)
- Results section only renders after a valid salary has been entered
- KiwiSaver rate dropdown is only visible when the KiwiSaver checkbox is checked
- Period selector defaults to Annual; switching period converts all figures in-place using frontend math (no additional API call)

**Period conversion factors** (based on 40-hour week):

| Period | Divisor |
|--------|---------|
| Annual | 1 |
| Monthly | 12 |
| Fortnightly | 26 |
| Weekly | 52 |
| Hourly | 2080 |

### Results display

- Income tax total (red)
  - Tax bands always shown indented below (dimmer text)
- KiwiSaver (amber) — only when opted in
- ACC Levy (amber) — only when opted in
- Divider
- Take Home (green, bold)

### State hook

`useTaxCalculation` hook owns:
- Debounced API call
- Loading / error state
- Current result object
- Period conversion logic

---

## Docker

### API Dockerfile

- Base image: `mcr.microsoft.com/dotnet/aspnet:10.0`
- Build image: `mcr.microsoft.com/dotnet/sdk:10.0`
- Multi-stage build: restore → build → publish → runtime
- Exposes port 5000

### Web Dockerfile

- Build stage: `node:lts-alpine`, runs `npm ci && npm run build`
- Runtime stage: `nginx:alpine` serves the built output
- `VITE_API_URL` accepted as a build arg
- Exposes port 3000 (nginx)

### docker-compose.yml

```yaml
services:
  api:
    build: ./api
    ports: ["5000:5000"]
  web:
    build:
      context: ./web
      args:
        VITE_API_URL: http://localhost:5000
    ports: ["3000:80"]
    depends_on: [api]
```

---

## Out of Scope

- Authentication
- Persistence / database
- Employer KiwiSaver contribution
- Student loan deductions
- Multiple tax years
- Mobile-specific layout (widget is responsive enough at centred fixed width)
