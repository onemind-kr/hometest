<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Cursor Cloud specific instructions

Standalone Next.js 16 (App Router) portfolio site with static, hardcoded content. No backend, database, auth, or env vars are required. Commands are in `package.json` (`dev`, `build`, `start`, `lint`).

- Dev server: `npm run dev` serves the single-page app at http://localhost:3000. This is the only service needed for end-to-end testing.
- There is no test runner configured (no `test` script, no Jest/Vitest/Playwright). Type checking runs implicitly during `npm run build`.
