<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

This is a single-service Next.js 16 (App Router, Turbopack) developer-portfolio site; there is no backend, database, or auth. Standard commands live in `package.json` (`dev`, `build`, `start`, `lint`).

- Dependencies use npm (`package-lock.json`); the startup update script runs `npm ci`.
- Run the dev server with `npm run dev` (serves on `http://localhost:3000`). Run it in a background/tmux session since it stays in the foreground.
- Lint is flat-config ESLint via `npm run lint`; `npm run build` also type-checks. There are no automated tests in this repo.
- Page content is authored in Korean — that is intentional, not a rendering bug.
