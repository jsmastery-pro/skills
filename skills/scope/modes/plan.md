# Scope Mode: plan

### Step 1: Locate the scope; greenfield / brownfield / monorepo

Light scan: skip dependencies and generated output (`node_modules/`, `.git/`, `.vs/`, `obj/`, `TestResults/`, generated `bin/`). Inspect source (e.g. `.ts`, `.tsx`, `.js`, `.jsx`, `.vue`, `.svelte`, `.py`, `.go`, `.rs`, `.cs`, `.fs`, `.razor`), manifests/config (`package.json`, `*.sln`, `*.slnx`, `*.csproj`, `*.fsproj`, `global.json`, `Directory.Build.props`, `Directory.Packages.props`), root `AGENTS.md` and existing scopes. Preserve established foundations and scope layouts. Judge maturity by implemented behavior, not starter code, manifests or planning history.

Scope by product boundary: one product, one scope, however many layers, projects, frontends, APIs, workers, or services implement it. Deployables and workspace markers are signals, not proof of separate products. A layered .NET API (`Domain`/`Application`/`Infrastructure`/`*.Tests`) is one product, not a monorepo.

Read only relevant routes before Step 2:

- Multiple workspaces, application manifests or deployables → first resolve products and workspaces via `modes/plan-monorepo.md`.
- Empty or scaffold only → `modes/plan-greenfield.md`.
- Existing capabilities → enroll via `modes/plan-brownfield.md`.
- Mixed → enroll existing work as brownfield, then read greenfield guidance only for missing foundations in new or incomplete areas.

### Step 2: Ask (generated question walk, as decision panels)

Do not follow a fixed script or a set number of rounds. Enumerate the planning dimensions THIS product needs (generate them from the idea and `AGENTS.md`), then ask them one after another as batched decision panels (up to 4 per panel), as many panels as it takes. Infer and skip anything already stated; ask everything else. Never cap the questions to save time, and never end while a load bearing dimension is unasked.

Cover at least these dimension groups (a checklist of what to reach, not an order to recite; add product specific dimensions freely):

- **Product & business**: MVP boundary (smallest version delivering the core value; most important); primary audience (only if unclear); monetization (free / subscription / one time / usage based / ads / none yet; shapes billing features); success metric (signups, activation, revenue; informs analytics features); constraints (deadline, budget, team size, compliance, existing systems, mandated platforms, deployment restrictions, compatibility). Record only explicit mandates on `**Constraints:**`. Preferences and planning context inform phasing. Leave technology selection to `/architect`.
- **Capabilities**: the cross cutting capabilities the product plausibly needs, by type (e.g. authentication, authorization (roles, permissions), multi tenant orgs, payments/billing, email/notifications, file/media upload, search, realtime, admin panel, public API, background jobs and schedules, messaging and events, third party integrations and webhooks, audit trail, reporting and exports, import or migration from a legacy system), as a multi select. Confirm in scope this slice vs deferred; each selected becomes one or more features. Name capabilities, never the implementing tool.
- **Cross cutting & go to market** (routinely forgotten, in the plan from day one): SEO (public/marketing pages, metadata, sitemap, structured data, social cards, SSR/SSG needs; skip for purely internal/auth walled apps); performance (Core Web Vitals targets, caching, expected load); analytics & tracking (product analytics, error monitoring, conversion events); accessibility (WCAG target); internationalization (languages/locales, RTL); legal/compliance (cookie consent, privacy/terms, GDPR/CCPA, age gating). Backend where relevant: load, latency, availability, observability (logs, tracing, health checks), API compatibility/versioning, rate limits, idempotency, retries, retention, backups and recovery objectives. Capture outcomes and known targets in acceptance criteria unless independently deliverable. `/architect` selects mechanisms. No UI → skip UI-only items.

**Coverage check before Step 3:** walk every item in the groups above. Each is asked, inferred (say from what) or not relevant here (e.g. SEO with no UI). Ask whatever is left. Report anything still open under Heads up, never written into the scope as if decided.

Each "yes" becomes its own feature or folds into a relevant feature's acceptance criteria seeds (e.g. "SEO metadata present" on each public page; cookie consent its own feature).

### Step 3: Choose the build approach (decision panel)

Decides how every feature is sliced and sequenced. No fixed procedure; reason about this product (goal, the product & business constraints from Step 2, production build vs throwaway), then present a panel of the named approaches, each stated by its guiding principle (not steps), recommending exactly one:

- **Tracer Bullet**: vertical slices; each feature built end to end through every layer, working.
- **Skateboard**: MVP first; ship the thinnest usable whole first, then grow it.
- **Facade**: UI first; a clickable shell on placeholder data, then wire the back. Prototype grade (fast to demo, not production complete).
- **Journey**: a complete user path end to end per phase.

Reason out the pick, never hardcode it or its mechanics: default for a proper production build is Tracer Bullet; shift only when the goal calls for it (fast validation of one core loop → Skateboard; the experience/funnel is the product → Journey; a quick clickable prototype → Facade, said plainly to be prototype grade). One line why in terms of this product. Never name a tool; the approach shapes how, not with what.

**Once the approach is chosen, read its persona file and adopt that engineer's role for decomposition** (`approaches/tracer-bullet.md`, `approaches/skateboard.md`, `approaches/facade.md`, or `approaches/journey.md`). Read only the chosen one. Each persona defines how that engineer slices, what the first slice or deliverable is, what is real vs deferred, and the sequencing, with a worked example. All slicing and sequencing in Step 4 and Step 5 follows that persona. A per feature override (Step 5) reads that feature's chosen persona and applies it to that feature only.

Record it (the propagation source) in the scope header: `Build approach: <name> (<one-line principle>)`. It also sets each feature's Phase (its slice / journey), shown in the At a glance table and as section grouping.

Header value = project default; a single feature may override via the optional per feature Approach (Step 5), a tag beside its heading (e.g. `· Facade`). Precedence: own tag if set, else project default; tag only when it differs (no tag = inherit).

### Step 4: Foundations first sequencing (a principle every build approach obeys)

Apply `modes/plan-greenfield.md` for new foundations and `modes/plan-brownfield.md` for existing capabilities. Plan required foundations (stack, tooling, data model, design system, walking skeleton) as explicit rows before dependent features. Reuse existing foundations, including scaffolded ones. In brownfield and mixed products, assess each affected workspace, plan only missing or incomplete foundations and plan shared ones once.

Facade: clickable mock screens first, then data model if needed, then prove one real integration through the skeleton before wiring remaining screens. Tracer Bullet: merge the skeleton with the first real slice.

Order slices per Step 3. Phasing: `Foundation`, `Skeleton`, slice/journey (e.g. `Slice 2`), or `Deferred`. Order: integer build sequence across the scope.

### Step 5: Decompose into coarse feature sections (you reason; don't ask)

From the answers, produce the feature list: foundations first (Step 4), then slices, then explicitly deferred nice to haves. Per feature:

- Keep features small but whole: one business capability a user or operator would recognize, e.g. one page or one cohesive unit (a listing, a product page, and a cart are three features, not one "storefront"; backend: one integration or one job). Split anything spanning unrelated screens or capabilities, never one capability by layer, app, or service (its UI, API, realtime push, events, each service's part): that division, its contracts, and its order go in the spec's `## Build plan`.
- **Intent (1 to 2 lines)**: what it is and why it matters.
- **Done when line (acceptance criteria seeds)**: one compact `Done when:` line of observable outcomes (e.g. "user can filter the list and the URL reflects it; empty and error states render"). Seeds, not a spec; `/architect` grows them into the spec's full requirements and acceptance criteria. Load bearing outcomes only.
- **Workflow tier** (only when it differs from the project default set in Step 5b): `Prototype` / `Alpha` / `Beta` / `GA`, from this feature's risk, scope, and compliance sensitivity. Most features inherit the project default; tag a feature only when it warrants more or less rigor than the rest (e.g. in a `Beta` project: `· GA` on payment capture, ledger or balance changes, authorization rules, a migration over production data, or a public API contract; `· Alpha` on an internal read only report; `· Prototype` on a spike). Higher tier → more likely `Needs spec: yes`.
- **Approach (optional per feature override)**: defaults to inherit. Only when genuinely best built differently, run a Build approach panel for THAT feature: `(recommended) inherit the project default` on top, plus the named approaches (Tracer Bullet · Skateboard · Facade (prototype grade) · Journey) as overrides; same panel and no hardcoded tool conventions as Step 3, tag and precedence rules per Step 3.
- **Needs spec?**: the invent test: would building it require a decision the engineer hasn't made? Yes for a provider/library choice, a data model, a cross cutting pattern, the design system, a whole page/screen with no spec yet, or behavior that is not trivial (search, filtering, recommendations). No only for genuinely pure implementation an existing `design.md`/spec/convention covers. Unsure → yes; an unflagged decision is the expensive miss. `GA`/`Beta` tier → almost always yes.
- Flag distinct unresolved decisions with `Needs spec: yes`. Track shared architectural decisions separately where appropriate. Reference them from dependent features, keeping `yes` for any with decisions of their own. Keep one row per capability. `/architect` chooses single, umbrella or child specs. Service tasks and order belong in `## Build plan`.

No build task breakdown: a not yet designed feature gets exactly one checkbox, its entry command (`/architect <feature>` if it `needs a decision`, else `/develop <feature>`; the coding standards and tooling foundation's is `/audit`). Never enumerate UI / data model / API / test sub tasks, and never add a separate `Next:` line (the next step is the first unticked box). Never plan an analysis or inventory row or step (cataloguing duplication, listing call sites, auditing current state; SKILL.md Artifact ownership).

### Step 5b: Recommend the workflow depth (decision panel)

Recommend the default from product risk, intended use and feature risks. Tiers affect design rigor and suggested stages after `/develop`. Unresolved load-bearing decisions still require `/architect` or an `Assumed` spec at every tier. Finalize overrides only after the engineer picks the default.

- **question**: "How much workflow do you want by default for this project? Each level sets the stages a feature normally runs after `/develop`; a risky feature can still be bumped up, and `/architect` still applies whenever a decision is owed."
- **header**: "Workflow"
- **options**: show each tier's stages after `/develop`, suggested `done` point (`SKILL.md` Workflow tier) and fit. Recommend exactly one with a one-line rationale. The engineer decides.
  - `Prototype`: throwaway prototypes, experiments, personal one offs; `/develop` suggests `done` after self-check. Only the engineer confirms.
  - `Alpha`: low risk products and internal tools you still want proven.
  - `Beta`: most real products, internal services with consumers.
  - `GA`: high risk, payments, money movement, auth, PII, compliance, regulated, or team codebases; most features need a spec.

Record the pick as the project default in the scope header `**Workflow:**` line (see `scope-template.md`).

### Step 6: Write the scope (single file or epic split)

List the location again before writing (concurrent edits). Use the directory resolved in Steps 0 and 1. Preserve existing layouts. For new layouts use `docs/scope/` for one product, `<product>/` beneath it for independent products, `_root/` for shared work. Substitute `.workflow/` for `docs/` per Artifact ownership. Follow `scope-template.md`:

- New scope → one `scope.md`, whatever its feature count: At a glance table (including enrolled features) + phase grouped sections + legend.
- `index.md` + `<epic>.md` in the same directory → keep an existing split, or split when the engineer asks. Recommend it only on a later run (`SKILL.md` File shape).
- Run again (living update): edit in place, never a dated file: append new rows with the next free `#`, sharpen existing rows' intent/seeds, leave existing statuses untouched; set a now out of scope row to `dropped` (never delete). Brownfield: append enrolled `existing`/`in-progress` rows above the `planned` ones.

Citations are gated by Step 6b: ask that panel first (or confirm the chosen level) before adding any `(basis: …)` or `## References` content, and honor its level.

### Step 6b: References consent (one panel, covers sources AND links)

Ask ONE consent question governing both the `(basis: …)` citations and any reference links (one clear ask, not two). Panel; record the outcome as the References level:
- question: "Add a References section to the scope (where the recommendations come from, and optionally links)? The intent and reasoning stay either way. The links option runs a subagent that web searches and fetches pages to confirm official docs and standards, which costs some extra tokens."
- header: "References"
- options:
  - `No references, keep it clean (recommended)`
  - `Sources only (named project sources and practices, no web fetch)`
  - `Sources plus web verified links (fetches pages to confirm the links, costs some extra tokens)`

No references (or no answer): no `## References` section, no `(basis: …)` citations anywhere; the scope keeps its intent and reasoning and reads clean. Done.

Sources only (or the agent has no web tools): wherever the scope recommends something the engineer didn't dictate (phasing choice, order rationale, a suggested capability, a `Needs spec` flag, a tier call), append a short `(basis: …)`: a project source (`your AGENTS.md`, a spec, the existing stack) or a named practice (`vertical slices ship real value early`, `foundations before features`, `data model is the costliest thing to redo`); inline you have no web tools, so name the source or practice, never a URL. Add a `## References` section naming *Project sources* (verifiable) and *Practices & standards* (named); no Links group, no subagent. Done.

Sources plus web verified links: as Sources only, then verify the links with a read only web subagent (it only fetches; you do the writing), so links are confirmed, never fabricated:
- Spawn a read only `researcher` subagent (capability first). `model`: the cheapest tier; do not inherit the session model (Claude Code: the `researcher` type pins `haiku` and carries the web tools; a light model elsewhere) · `description: "Scope: verify reference links"`
- Tools: `Read`, `WebSearch`, `WebFetch` (no `Edit`; it does not write)
- `prompt`: the scope recommendations and the candidate sources. Job: confirm each load bearing `(basis: …)` is sound; where a canonical source is worth linking (an official doc, a named standard/practice), web search and fetch to confirm it exists and says what's claimed; return only the compact list of verified links (title + URL), or "none verified". Never invent a URL. Keep it lean.
- Then YOU (main thread) write the `## References` *Links* group from that verified list (web verified only, else "none verified"); the fetch happens once here, and nothing fetches these links again afterward. They are for a human to follow.
- No web tools or subagents: degrade to the Sources only behavior.

### Step 7: Report and hand off

Print the completion report using the `## /scope complete` block in `scope-template.md`, filled with this run's specifics. `/scope` does not run `/architect` or `/develop` for you; it hands you the ordered, coarse, weighted list to walk feature by feature (architect the `Needs spec: yes` ones, then build).
