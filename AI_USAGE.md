# AI Usage Log

Prompts used (summaries):
- Fix App Router params Promise mismatch in dynamic API route.
- Resolve virtualized list rowProps typing and data passing.
- Add Case detail route and hook wiring for dynamic params.
- Convert Case Queue grid layout to table and keep styling.
- Make table component reusable and rewire list page.
- Fix Next.js route handler params Promise mismatch and update signature.
- Resolve virtualized list rowProps typing; move custom props into data.
- Add detail route `src/app/cases/[caseId]/page.tsx` with dynamic params and hook.
- Wire "View Records" navigation to `/cases/{caseId}` and fix lowercased URL.
- Make Case Queue page full-width; convert grid to table layout.
- Extract Case Queue table into reusable component.
- Add static extracted evidence and connect highlights to PDF text.
- Add red callout popups connected to highlighted phrases.

Where AI helped vs where it misled:
- Helped: identified file locations, updated typing, routing, and component wiring quickly.
- Helped: refactored queue table into reusable component and kept styling consistent.
- Misled: intermediate edits reverted to `useCases` in detail page; required correction back to `useCase`.
- Misled: introduced missing prop destructuring (`request`) causing runtime error; fixed afterward.

Manual verification performed:
- Searched code with `rg` to confirm file paths and references.
- Opened and inspected `src/app/page.tsx`, `src/app/cases/[caseId]/page.tsx`,
  `src/components/organisms/WorkspaceViewer.tsx`, `src/components/organisms/WorkspaceReviewPanel.tsx`,
  and `src/hooks/use-cases.ts` to confirm changes were applied as intended.
