# Repository Guidelines

## Project Structure & Module Organization

This portfolio uses Hono, server-rendered TSX, and TypeScript on Node.js. `src/server.ts` starts the server; `src/index.tsx` defines the application, page layout, and routes. Reusable UI lives in `src/components/`, GitHub fetching and link data in `src/lib/`, shared types in `src/types/`, and environment configuration in `src/config/env.ts`. `src/cache.ts` caches repository results. Static CSS, images, and fonts live in `public/static/`, served at `/static/*`. Compiled output goes into `dist/`.

## Build, Test, and Development Commands

Use pnpm, pinned through the `packageManager` field, and keep `pnpm-lock.yaml` updated when dependencies change.

- `pnpm install`: install dependencies.
- `pnpm dev`: watch and run `src/server.ts`, loading variables from `.env`; the default URL is `http://localhost:3000`.
- `pnpm build`: compile TypeScript into `dist/` and check types.
- `pnpm lint`: run Oxlint with correctness checks and the Node plugin.
- `pnpm fmt:check`: check formatting without changing files.
- `pnpm fmt` / `pnpm lint:fix`: apply formatting or automatic lint fixes; review the resulting diff.

## Coding Style & Naming Conventions

Follow the existing two-space indentation, semicolons, single quotes (including JSX), and ES5 trailing commas. Oxfmt also sorts imports. Use strict TypeScript, explicit type-only imports, and `.js` extensions for local module imports. Name files in lowercase or kebab-case (for example, `project-card.tsx`), components and types in PascalCase, and functions and variables in camelCase. Components use `hono/jsx`; follow its existing `class` attribute convention.

## Testing Guidelines

There is no configured test framework, test script, or coverage threshold. Before submitting changes, run `pnpm build`, `pnpm lint`, and `pnpm fmt:check`. Manually verify the homepage, static assets, external links, responsive layout, and relevant empty/error states. For GitHub-fetching changes, verify cached results and failed-request behavior.

## Commit & Pull Request Guidelines

Whenever the user requests Git commits, delegate the task to the committer subagent. Wait for it to finish and report the results.

## Security & Configuration

Keep `.env` and tokens out of Git. Configuration supports `PORT` (default `3000`), optional `GITHUB_TOKEN`, and `CACHE_TTL_MS` (default `3600000`). Avoid logging credentials or including them in screenshots and fixtures.

## Subagent Delegation

The primary agent is responsible for planning, coordination, and final verification. Delegate specialized tasks to the appropriate subagents defined in `.codex/agents/` or provided by Codex.

### Explorer

- Delegate codebase exploration to `explorer` before planning complex changes.
- Request relevant files, dependencies, execution flows, and existing conventions.
- Use its findings to produce the implementation plan.
- Do not delegate architectural decisions or implementation tasks to `explorer`.

### Implementer

- Whenever the user approves a plan or requests its implementation, always delegate execution to `implementer`.
- Provide the complete approved plan without modifying or omitting details.
- Wait for the implementer to finish before proceeding.
- Resolve any questions or blockers raised by the implementer.
- Consult the user if resolving a blocker requires changing the approved plan.
- Do not delegate the planning phase to `implementer`.

### Tester

- Delegate testing and validation to `tester` after implementation.
- Require relevant build, lint, and formatting checks.
- Verify affected application flows and API contracts.
- Create or update automated tests only when an existing testing framework is available or the user explicitly approves introducing one.
- Do not proceed to final approval while relevant validation failures remain unresolved.
- Report any checks that could not be performed.

### Reviewer

- Delegate code review to `reviewer` after implementation and validation.
- Require verification against the original approved plan.
- Prioritize correctness, security, regressions, and maintainability.
- Delegate necessary corrections back to `implementer`.
- Consult the user before making corrections that change the approved plan.
- Repeat validation and review after corrections.

### Committer

- Whenever the user requests Git commits, delegate the task to `committer`.
- Wait for the committer to finish and report the results.
- Only create commits when explicitly requested by the user.
- Never push changes automatically.

### General Rules

- The primary agent owns planning, coordination, and final verification.
- Provide each subagent with sufficient context, requirements, and constraints.
- Ensure all subagents follow repository guidelines and conventions.
- Do not delegate unnecessarily for trivial tasks, except where delegation is explicitly required.
- Never allow multiple subagents to modify the same files concurrently.
- Do not silently modify the approved plan or expand its scope.
- Do not proceed with unresolved blockers that require user clarification.
- Verify subagent results before reporting task completion.
- Report unresolved blockers, validation failures, and deviations to the user.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
