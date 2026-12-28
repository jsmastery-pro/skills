# Audit Mode: new project or new workspace (Phase 1)

Trigger: every workspace is `new` (a stack spec, manifest and scaffold source may exist, that is the scaffold), or one `new` workspace inside another phase. In that second case ask for that workspace only, and the other phase still decides what may be written.

## Step 1: Work out what is still open

Read, in this order: the scaffold (manifests, config, installed tools, scripts, CI), the scope's constraints, the governing stack spec, the root and nested `AGENTS.md`. A topic any of them settles is not a question: record it. Ask every consequential choice still open, and nothing else.

- Ask a shared choice once for the repo, a stack specific one once per stack, naming the workspace in the question.
- Panels of up to 4 per round, as many rounds as it takes. Each has exactly one `(recommended)` option with a one line why, options worded for the real language and framework, and a free text slot last (Claude Code's picker adds "Other"; in plain text add it yourself).
- An installed or template provided tool is the recommended option, or not asked about at all.

## Step 2: Ask

**Architecture style** (per workspace; skip when a spec or `AGENTS.md` settles it): `Follow the current structure, no preset` · `Add preset principles`. On the second, a multi select of all four: Clean Architecture (`patterns/clean-architecture.md`), Functional (`patterns/functional.md`), Domain Driven Design (`patterns/domain-driven.md`), SOLID OOP (`patterns/solid-oop.md`). Do not read the files yet. They can be combined; where two picks conflict for this workspace (a class per behavior vs plain functions), ask which wins. A choice governs only the workspace it was asked for: a backend preset never shapes frontend components.

**Any stack:**
- Type strictness, only where the language checks types and its config leaves it open: `strict` · `gradual` (strict for new code) · `loose`, in that language's terms (below).
- Module and folder structure: `folder-by-feature` · `by-layer` · match what the scaffold set.
- More standards (multi select): documented public APIs · a consistent error handling pattern · validate config and env vars at startup · consistent naming · conventional commit messages.

**JavaScript, TypeScript and any UI** (Razor and Blazor included): TypeScript strictness (`strict` = `tsconfig` strict, no needless `any`, exhaustive unions; never asked of a JavaScript only project) · named exports only (JavaScript and TypeScript; no default exports, except where the framework requires them) · accessibility baseline (WCAG AA) · component conventions (where components live, server vs client split, colocated styles and tests) · the styling and design system in use, when the scaffold leaves it open.

**.NET:** pick only what this app's type makes real.
- Every app: strictness as two separate choices, nullable reference types (on · new code only · off) and warnings (as errors · visible); analyzer severity and `.editorconfig`, async all the way with a `CancellationToken` passed through, options classes validated at startup, how services are registered.
- HTTP API: error shape (`ProblemDetails` or the existing contract), where validation lives, how endpoints are grouped within the style already chosen.
- Worker or messaging: retry and idempotency rules, graceful shutdown.
- Owns a database through a tool already chosen: who creates migrations and how they are reviewed. No database → no such question.

**Other stacks:** the same topics in that language's own terms (e.g. Python type checking and formatting, Go error wrapping and package layout).

**Tooling** (recorded here; `/develop tooling` installs all of it except the test runner):
- Linting and formatting: the standard linter + formatter for this stack (e.g. ESLint + Prettier, or `dotnet format` + the SDK analyzers) · a specific alternative · minimal for now.
- Checks before commit: lint + format + typecheck or build on every commit (suggested) · format only · none.
- Testing, per workspace (strategy and preferred runner; `/test` owns the setup): unit + integration with a framework that fits the stack, e.g. Vitest or xUnit (suggested) · typecheck or build + manual `/check verify` only · tests first (TDD).
- Continuous integration: a basic check on push (suggested) · not yet · already configured.
- Git integration, once per repo: let the workflow branch per feature, commit as milestones land, and drive PRs (`on`, suggested for solo/most) · manage git yourself (`off`). If `on`, also capture `branch prefix` (default `feat/`) and `commit` (`per-milestone` (suggested) · `end-of-build` · `manual`). Push and PRs always confirm. **On `on`, if this is not yet a git repo (`git rev-parse` fails), run `git init` now and offer an initial commit of the scaffold and docs.** On `off`, never init.

Drop what does not apply (no CI question for a throwaway prototype). Add a stack specific convention worth pinning.

## Step 3: Sweep, then write

Run the Tool skills sweep (`modes/tool-skills.md`). Then read `agent-prompt.md` and only the preset files picked, and follow its NEW PROJECT section. Every answer lands in a file: conventions under `## Rules` (or a workspace's `## Conventions`), tooling and testing under `## Tooling`, git under `## Git`.
