# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a small Node.js and Express app. `server.js` starts the app and mounts routers from `routes/`. Business logic and JSON persistence live in `lib/`; shop, tax, coupon, and inventory settings live in `config.js`. The browser UI is under `public/` (`index.html`, `css/`, and `js/`). Local application data is in `data/db.json`. Architecture documentation is in `docs/`, and automated tests are in `test/`.

## Build, Test, and Development Commands

- `npm install` installs the Express and body-parser dependencies.
- `npm start` runs the server on port 3000, or on the port set by `PORT`.
- `node --test` runs the repository’s `node:test` suites. Tests use in-memory fixtures; keep them independent of `data/db.json`.

There is no build step. The current `npm test` script is a placeholder that exits with an error; use `node --test` to run tests.

## Coding Style & Naming Conventions

Follow the existing CommonJS style and use two spaces for indentation. Use `camelCase` for functions and variables, and descriptive names for route handlers and tests. Keep route wiring in `routes/` and domain calculations in `lib/`. No formatter or linter is configured; match the surrounding file’s style and avoid unrelated refactors.

## Testing Guidelines

Use Node’s built-in `node:test` and `node:assert/strict`. Name test files `*.test.js` under `test/`, with focused cases for the behavior being changed. For example, run `node --test` after changing pricing, dates, ledger, or inventory code. Prefer in-memory fixtures so tests cannot modify the sample database.

## Commits and Pull Requests

No Git history or hosting metadata was available in this checkout to establish a commit convention. Use a short, imperative commit subject that describes the change. Pull requests should explain the user-visible behavior, link a ticket when available, list test commands and results, and include screenshots for browser UI changes.

## Security and Data

Do not commit real customer information or local database changes. Keep credentials and deployment-specific settings out of source control; review `config.js` before exposing the app beyond local development.
