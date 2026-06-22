# TaxLab — Frontend

React 19 + TypeScript + Vite single-page application.

## Stack

- **Vite** with `@vitejs/plugin-react` (Oxc transforms)
- **React Compiler** enabled via `reactCompilerPreset` — automatic memoisation, no manual `useMemo`/`useCallback`
- **TanStack Query** for data fetching with caching and background refetch
- **use-debounce** for debounced API calls
- **CSS Modules** with CSS custom properties for design tokens

## ESLint

Type-aware rules enabled: `tseslint.configs.strictTypeChecked` + `stylisticTypeChecked`, plus `eslint-plugin-react-x` and `eslint-plugin-react-dom`.

```bash
npm run lint
```

## Dev server

```bash
VITE_API_URL=http://localhost:5244 npm run dev
```

## Build

```bash
npm run build
```
