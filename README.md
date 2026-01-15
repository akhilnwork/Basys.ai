# Basys Workbench

## Architecture Overview

```mermaid
flowchart LR
  UI[Next.js App Router UI] -->|fetch| API[/Next.js Route Handlers/]
  API --> DB[(Mock DB + Data Generator)]
  UI -->|state| Zustand[Zustand Store]
  UI -->|cache| ReactQuery[TanStack Query]
  subgraph Components
    CaseQueue[Case Queue List]
    Workspace[Case Detail Workspace]
  end
  UI --> Components
```

## Setup and Run

Prereqs:
- Node.js 18+
- pnpm, npm, or yarn

Install and run:
```bash
# install
npm install

# dev server
npm run dev
```

Open `http://localhost:3000`.

## Libraries Used (and Why)

- Next.js (App Router): routing, API routes, and fast local development.
- TanStack Query: declarative data fetching and cache management.
- Zustand: simple, in-memory UI state (filters/search).
- react-window: virtualized lists for large case queues.
- Tailwind CSS: rapid styling with consistent design tokens.

## PHI Exposure Minimization

What was done:
- No PHI stored in `localStorage` or `sessionStorage`.
- Search filters remain in-memory (Zustand) and are not synced to URL query params.
- URLs only include opaque case IDs (e.g., `pa-10293`), not patient names or DOB.
- API list endpoint returns redacted member fields (name only).

What would be added in production:
- Token-based auth (JWT or session cookies) with server-side role checks.
- Field-level redaction and masking for sensitive fields.
- Content Security Policy (CSP) to reduce XSS risk.
- Audit logging for access to patient records.
- Rate limiting and anomaly detection on API routes.
