# Scope Mode: plan

### Step 1: Locate the scope; greenfield / brownfield / monorepo

Light scan: skip dependencies and generated output (`node_modules/`, `.git/`, `.vs/`, `obj/`, `TestResults/`, generated `bin/`). Inspect source (e.g. `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`, `.svelte`, `.py`, `.go`, `.rs`, `.cs`, `.fs`, `.razor`), manifests/config (`package.json`, `*.sln`, `*.slnx`, `*.csproj`, `*.fsproj`, `global.json`, `Directory.Build.props`, `Directory.Packages.props`), root `AGENTS.md` and existing scopes. Preserve established foundations and scope layouts. Judge maturity by implemented behavior, not starter code, manifests or planning history.

One product keeps one scope across layers, services and apps. A layered .NET API (`Domain`/`Application`/`Infrastructure`/`*.Tests`) alone is not a monorepo. Before Step 2 read just the applicable routes:

- Multiple workspaces, app manifests or deployables: resolve products first via `modes/plan-monorepo.md`.
- Empty or scaffold only: `modes/plan-greenfield.md`.
- Existing capabilities: enroll via `modes/plan-brownfield.md`.
- Mixed: enroll existing work first, then use greenfield guidance for missing foundations in new or incomplete areas.

### Step 2: Ask (generated question walk, as decision panels)

Generate topics from the idea and `AGENTS.md`, covering the checklist below plus product-specific needs in any useful order. Infer stated answers. Ask the rest in decision panels of up to four questions per round. Never cap rounds or leave load-bearing questions unasked.

- **Product & business**: MVP boundary (smallest version delivering the core value; most important); primary audience (only if unclear); monetization (free / subscription / one time / usage based / ads / none yet; shapes billing features); success metric (signups, activation, revenue; informs analytics features); constraints (deadline, budget, team size, compliance, existing systems, mandated platforms, deployment restrictions, compatibility). Record only explicit mandates on `**Constraints:**`. Preferences and planning context inform phasing. Leave technology selection to `/architect`.
- **Capabilities**: the cross cutting capabilities the product plausibly needs, by type (e.g. authentication, authorization (roles, permissions), multi tenant orgs, payments/billing, email/notifications, file/media upload, search, realtime, admin panel, public API, background jobs and schedules, messaging and events, third party integrations and webhooks, audit trail, reporting and exports, import or migration from a legacy system), as a multi select. Confirm in scope this slice vs deferred; each selected becomes one or more features. Name capabilities, never the implementing tool.
- **Cross cutting & go to market** (routinely forgotten, in the plan from day one): SEO (public/marketing pages, metadata, sitemap, structured data, social cards, SSR/SSG needs; skip for purely internal/auth walled apps); performance (Core Web Vitals targets, caching, expected load); analytics & tracking (product analytics, error monitoring, conversion events); accessibility (WCAG target); internationalization (languages/locales, RTL); legal/compliance (cookie consent, privacy/terms, GDPR/CCPA, age gating). Backend where relevant: load, latency, availability, observability (logs, tracing, health checks), API compatibility/versioning, rate limits, idempotency, retries, retention, backups and recovery objectives. Capture outcomes and known targets in acceptance criteria unless independently deliverable. `/architect` selects mechanisms. No UI → skip UI-only items.

**Coverage check before Step 3:** walk every item in the groups above. Each is asked, inferred (say from what) or not relevant here (e.g. SEO with no UI). Ask whatever is left. Report anything still open under Heads up, never written into the scope as if decided.

Each "yes" becomes its own feature or folds into a relevant feature's acceptance criteria seeds (e.g. "SEO metadata present" on each public page; cookie consent its own feature).

### Step 3: Choose the build approach

Present four principles in a decision panel. Recommend one with a product-specific reason based on goals, constraints and production vs prototype needs. No tool choices.

- **Tracer Bullet** (production default): prove one narrow working slice end to end, then deepen it.
- **Skateboard** for fast validation: ship the thinnest usable product, then grow it.
- **Facade** for quick demos: clickable UI on placeholder data, wired later. Explicitly prototype grade.
- **Journey** when the funnel or experience is central: finish one full user path per phase.

Record `**Build approach:** <name> (<one-line principle>)` as project default. Read only the selected persona (`approaches/tracer-bullet.md`, `approaches/skateboard.md`, `approaches/facade.md` or `approaches/journey.md`). Adopt its role and worked example for Steps 4 and 5: slice shape, first deliverable, real vs deferred behavior and sequence. Read additional personas only for chosen feature overrides, once each per plan. Apply each override only to its tagged feature.

### Step 4: Foundations first

Assess each affected workspace. Reuse established foundations, including scaffolded ones. Plan missing or incomplete foundations (stack, tooling, data model, design system and walking skeleton as applicable) as explicit rows once each before dependent work. Follow the routes from Step 1, reusing files already read. Facade puts mock screens before persistence and skeleton. Tracer Bullet merges skeleton with slice 1.

Order by integer sequence across the scope. Use the approach to group sections and set table phases: `Foundation`, `Skeleton`, slice/journey (e.g. `Slice 2`), `Deferred`.

### Step 5: Decompose into coarse feature sections (you reason; don't ask)

Derive foundations, slices and deferred extras from the answers. Per feature:

- One recognizable capability per row: listing, product page and cart are three, not one storefront. Split unrelated screens and capabilities. A job or integration can stand alone. Keep one capability together across UI, API, push, events and services. Contracts, tasks and dependency order go in the spec's `## Build plan`.
- Intent: what and why in 1 to 2 lines. Give one `Done when:` line of essential observable outcomes (e.g. filtering updates the URL, empty and error states render). These seed full acceptance criteria for `/architect`.
- **Workflow tier**: inherit unless risk, scope or compliance warrants a different tag. In a Beta project consider `· GA` for payments, ledger/balance changes, authorization, production migrations or public API contracts, `· Alpha` for an internal read-only report, `· Prototype` for a spike.
- **Approach**: only if another strategy fits better, offer a panel with `(recommended) inherit the project default` first plus the Step 3 alternatives (omit the current default). Tag only differences beside the heading (e.g. `· Facade`).
- **Needs spec?**: the invent test: would building it require a decision the engineer hasn't made? Yes for a provider/library choice, a data model, a cross cutting pattern, the design system, a whole page/screen with no spec yet, or behavior that is not trivial (search, filtering, recommendations). No only for genuinely pure implementation an existing `design.md`/spec/convention covers. Unsure → yes; an unflagged decision is the expensive miss. `GA`/`Beta` tier → almost always yes.
- Mark each distinct unresolved decision `Needs spec: yes`. Track shared decisions separately where useful. Reference them from dependents, retaining `yes` for decisions of their own. `/architect` chooses single, umbrella or child specs.

Before design give exactly one entry checkbox: `/architect <feature>` if a decision is needed, otherwise `/develop <feature>`, or `/audit` for standards and tooling. No build subtasks, separate `Next:` line (first unticked box wins), analysis or inventory steps (duplication, call sites, current state belong with the spec).

### Step 5b: Recommend the workflow depth (decision panel)

Recommend from intended use, product risk, and the size and risk of the feature mix. At every tier unresolved load-bearing decisions need `/architect` or an `Assumed` spec. Finalize overrides after the engineer picks the default.

- **Workflow** panel: "How much workflow do you want by default? Risky features can use a higher tier. Decisions still go to /architect."
- Show each tier's stages after `/develop`, suggested completion point (see `SKILL.md`) and fit. Recommend one with a reason.
  - `Prototype`: throwaway prototypes, experiments, personal one offs; `/develop` suggests `done` after self-check. Only the engineer confirms.
  - `Alpha`: low risk products and internal tools you still want proven.
  - `Beta`: most real products, internal services with consumers.
  - `GA`: high risk, payments, money movement, auth, PII, compliance, regulated, or team codebases; most features need a spec.

Record the pick as the project default in the scope header `**Workflow:**` line (see `scope-template.md`).

### Step 6: Write the scope (single file or epic split)

Recheck the directory from Steps 0 and 1 for concurrent edits. Follow `SKILL.md` File shape and `scope-template.md` under the active artifact base. One product uses `docs/scope/`, independent products use `<product>/` beneath it, shared work uses `_root/`. Substitute `.workflow/` per Artifact ownership. Start with one file regardless of size unless asked to split. Preserve existing layouts.

Update in place: append next free IDs, sharpen intent/seeds, preserve statuses except mark removed scope `dropped`, never delete. Include enrolled features in the table and above planned sections. Get Step 6b consent before adding citations or references.

### Step 6b: References consent (one panel, covers sources AND links)

Ask once and record the level. **References** panel: "Include sources for recommendations? Reasoning stays either way. Verified links cost extra tokens for a subagent to search and fetch official docs and standards."

- **No references, keep it clean (recommended)** or unanswered: retain intent and reasoning, omit `(basis: …)` and `## References`.
- **Sources only**: give each recommendation the engineer didn't dictate (phasing, order, capabilities, spec flags, tiers) a short `(basis: …)` naming a project source (`AGENTS.md`, spec, stack) or practice (vertical slices, foundations first, costly data model changes). Under `## References` list verifiable *Project sources* and named *Practices & standards*. No links, web requests or subagent.
- **Sources plus web verified links**: include the same named sources and bases, then verify links once. Without web tools or subagents fall back to Sources only.

For verified links use a read-only researcher (Claude Code: `researcher` pins `haiku`, otherwise explicitly set the cheapest tier, never inherit). Description: "Scope: verify reference links". Tools: `Read`, `WebSearch`, `WebFetch` only. Supply recommendations and candidate sources. Check each load-bearing basis. Search and fetch useful canonical docs, practices or standards to verify existence and support for claims. Return only verified titles and URLs or "none verified". Main thread alone writes the *Links* group from that result. Never invent or refetch links. They are for human readers.

### Step 7: Report and hand off

Print the completion report using the `## /scope complete` block in `scope-template.md`, filled with this run's specifics. `/scope` does not run `/architect` or `/develop` for you; it hands you the ordered, coarse, weighted list to walk feature by feature (architect the `Needs spec: yes` ones, then build).
