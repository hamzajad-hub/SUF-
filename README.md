# SUF React frontend

React + Vite frontend for Stack Under Flow. This repository is the frontend team's deliverable; the backend will be implemented and connected by teammates.

## Run locally

Install Node.js 22 or later and pnpm, then run these commands from the project folder:

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. For a production build and preview:

```sh
pnpm build
pnpm preview
```

## Files

- `src/main.jsx`: React Login and Sign Up screens, form state, and validation.
- `src/style.css`: responsive layout, colors, and typography.
- `public/logo.png`: current SUF logo concept.
- `index.html`: application entry page.
- `pnpm-lock.yaml`: shared dependency versions; commit this file.
- `docs/PROJECT-PLAN.md`: agreed product plan, including future features.

## Backend handoff

The form submit handler in `src/main.jsx` is the integration point. It currently validates input and displays a preview message; it makes no authentication requests. Coordinate endpoint URLs, request/response formats, session handling, error messages, and password rules with the backend team before connecting it.

- Login collects email and password.
- Sign Up collects username, email, password, and confirmation. It currently requires a 3–24 character username using letters, numbers, or underscores, and a password of at least 12 characters. These are initial frontend rules to align with the backend.
- Password reset and 42 account verification still need backend flows.
- Server-side validation and authentication must be enforced by the backend.
- Never include backend secrets in frontend files or browser environment variables.

Commit source, assets, configuration, documentation, and the lockfile. `node_modules/`, `dist/`, and local environment files are excluded by `.gitignore`. Each teammate installs dependencies locally.

Includes responsive Login and Sign Up interfaces, input validation, password visibility, and a 42 verification explanation. Authentication, password reset, and 42 verification are not connected to a backend. Forms never store passwords or pretend to authenticate users.

Fonts: Inter and JetBrains Mono (Google Fonts with local fallbacks). Logo: SUF circuit concept supplied by the team. Next step: select the backend/authentication service and connect these forms.
