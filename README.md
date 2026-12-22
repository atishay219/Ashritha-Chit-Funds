# Ashritha Chit Funds

Corporate informational website for **Ashritha Chit Funds** (*Part of Ashritha Group*), built with Next.js App Router, TypeScript (strict mode), and Tailwind CSS, configured for static export (`out/`).

## Scope & Compliance

- **Frontend-only static website**: No backend APIs, databases, member login, payments, or tracking/analytics.
- **Educational illustrations**: All financial examples (`Example A`, `Example B`, `Example C`) are fictional educational illustrations, not available schemes or promised payouts.
- **Draft & sample placeholders**: Sample branch entries, disclosures, and privacy copy are clearly marked as samples/drafts and require formal verification prior to publication.

## Routes

- `/` — Homepage
- `/about` — About Ashritha
- `/how-it-works` — Interactive walkthrough and plain-text guide
- `/examples` — Financial examples overview and side-by-side comparison (`?left=...&right=...`)
- `/examples/example-a`, `/examples/example-b`, `/examples/example-c` — Individual annotated calculation ledgers
- `/questions` — Searchable categorised FAQs, glossary, and Visit Checklist integration
- `/branches` — Sample branch directory with search and area filter
- `/support` — Informational customer support guide
- `/visit-checklist` — Interactive, printable, device-only Visit Checklist
- `/disclosures` — Draft disclosures and legal placeholders
- `/privacy` — Draft privacy notice

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Static Export Build

Generates the static site in `out/`:

```bash
npm run build
```

## Testing

Run unit tests (Vitest):

```bash
npm test
```

Run browser tests (Playwright against the static `out/` build):

```bash
npx playwright install chromium
npm run test:e2e
```
