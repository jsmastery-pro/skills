# Monorepo: resolve products before planning

Inspect workspace markers (`pnpm-workspace.yaml`, `turbo.json`, `nx.json`, `lerna.json`, root `package.json` workspaces), manifests (`apps/*`, `packages/*`, `web/package.json`, `api/*.csproj`), solutions (`*.sln`, `*.slnx`) and service orchestration. Distinguish runnable apps and workers (including .NET Web, Worker and executables) from layers, libraries, tests, databases and caches.

Group by product docs, objectives, user journeys, roadmaps and engineer constraints. Separate teams, repositories, stacks or deployment cycles alone prove nothing. Separate only independent products or services explicitly managed independently. If unclear, recommend a grouping with reasons and let the engineer decide.

- One product: `docs/scope/` across all workspaces. One lifecycle per business feature. List all affected paths in `Code area`. Responsibilities, dependencies and build order belong in the spec's `## Build plan`.
- Independent products: `docs/scope/<product>/` each. Keep one linked line with done/total per product and applicable `_root` in `docs/scope/index.md`. Refresh on additions or rollup changes. Follow Step 0 for targeting and shared defaults.
- Follow existing per workspace layouts. Flag a split product and recommend merging in the report. Never move files unasked.
- Read root and nested `AGENTS.md`. Apply local conventions in their areas. Assess stack, architecture and foundation readiness separately per workspace. Reuse established work. Follow the applicable greenfield and brownfield routes in plan Step 1. Meaningful UI needs design foundations, owned storage needs persistence conventions.
- Plan shared foundations once within their product. Use `_root` only for work implemented and maintained once across products (repo tooling, shared libraries, a shared design system in `packages/ui`, common infrastructure). Distinct behavior, acceptance criteria or responsibilities require coordinated rows in each product. Record dependencies between rows and shared work.
