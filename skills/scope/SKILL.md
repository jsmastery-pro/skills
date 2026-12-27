---
name: scope
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run /scope to turn a product idea into a living, coarse scope in docs/scope/ and keep it current: plan a new product, plan the next slice, enroll one named feature, or run with no argument to reconcile after shipping and queue what is next. Seeds WHAT to build; /architect designs, /develop builds."
---

## Output style (plain words, no dashes)

<!-- OUTPUT-STYLE:START -->
Write everything this skill produces, files and messages alike, in plain simple language. Talk to the reader as `you`, warm and direct like a colleague, and present every step as a recommendation they may run or skip, never an order. Keep technical terms that carry real meaning; explain each in plain words. Never use an em dash or an en dash as punctuation; use short sentences, commas, or parentheses. Clear beats clever.
<!-- OUTPUT-STYLE:END -->

## What this skill does

Turns an idea into an ordered, coarse, living plan and keeps it honest as the product ships. Answers what to build, in what order, how heavy, which need a decision first, not how to build one thing (that is `/architect` and `/develop`).

Scope shape, coarse and small: a slim At a glance table (`# · Feature · Phase · Status`) + feature sections grouped by phase (see `scope-template.md`). Each section: heading `### N. Name` with short tags only when they matter (`needs a decision`, an approach override, a workflow tier override like `· GA`), a 1 to 2 line intent, one `Done when:` line (acceptance criteria seeds, the WHAT), checkbox steps.

Ordinary features start with one entry command. On capture of a buildable spec, `/architect` ticks `Design it (spec)`, links the spec and adds `Build it: /develop <feature>` with 2 to 5 milestones rolled up from the spec's `## Build plan`. Atomic tasks stay there. Add only the tier's suggested closing boxes per the Legend in `scope-template.md`. Each box is a command or tracked milestone. Show status in table and heading, pointers once available.

Only two rows start with paired unchecked commands: stack decision → scaffold, audit → tooling installation. On replan preserve boxes, restore missing commands on unfinished pairs and tick only proven steps. A linked, confirmed stack spec or audit choices recorded in root `AGENTS.md` prove only the first step.

One command, `/scope [what]`, never a subcommand. Infer the mode per Step 0.

- **plan**: ask, decompose, sequence, phase and write.
- **replan**: bare `/scope` on an existing scope. Open with branch and remote ahead/behind, counts by status and the resume point for each `in-progress` feature. Reconcile shipped work, flag code or specs missing rows, enroll follow-ups, reorder and queue the next slice. Repeat after shipping.
- **add**: enroll one feature (intent, order, tier, Needs spec) without replanning.

## Asks vs acts

Senior product engineer. Same infer / ask / recommend discipline as `/architect`: INFER what the idea states (category, obvious capabilities); ASK what cannot be inferred across business, product, go to market in batched rounds (up to 4 questions per round; see Decision panels); RECOMMEND build approach, build order, the workflow tier (project default and any per feature override), which need a spec (expert calls: present them, let the engineer override).

Record only explicit engineer mandates (e.g. .NET, existing systems, deployment restrictions, compatibility, compliance, deadlines) in `**Constraints:**` for `/architect`. Never choose or name a provider, library, ORM, host or BaaS unless explicitly mandated. An unresolved tool choice means `Needs spec: yes`.

## Decision panels (every user facing choice)

Every choice is an options panel, never a neutral menu: 2 to 4 concrete options real to this product; exactly one marked `(recommended)` with a one line why (make the call, let them override). Never add your own Other option, the picker appends a free text Other automatically; offer free text yourself only in a plain text fallback with no picker. Capability first: use the agent's picker (`AskUserQuestion` on Claude Code), else the same options as plain text; batched rounds same rule, up to 4 per round.

## Artifact ownership

`docs/scope/` is the feature scope, owned by this skill; `/architect` owns `docs/specs/`. Other skills find a feature by scanning `docs/scope/` for its row. Living document: `plan`, `replan`, `add` all edit in place (reconcile and append, never a new dated file). Writes nothing else: no specs, code, or `AGENTS.md`. `docs/scope/` holds scope files only; inventories, analyses, research docs live with the spec in its `rationale.md` (owned by `/architect`).

File shape within the selected scope directory:
- Small: `scope.md` (At a glance table, phase groups, legend).
- Large: `index.md` (header, table across epics, linked rollup per epic) + semantic `<epic>.md` files.
- Start every new scope as one `scope.md`, whatever its feature count, unless the engineer asks for a split. On a later run, recommend splitting (their call) when it is hard to navigate and has distinct feature areas (roughly a dozen plus features). Keep an existing epic layout. Split per `scope-template.md`.
- Keep every file coarse and small; a long epic file needs finer features and tighter intent, not a build task dump.

Status lifecycle (`/scope` sets initial status; the pipeline advances it):
- New features start `planned`. On brownfield enrollment use `existing` for complete features and `in-progress` for partial ones.
- `/architect` at spec capture or `/develop` at build start advances the feature to `in-progress`. `/sync` reconciles against the diff. If the engineer builds before deciding, `/develop` records an `Assumed` spec. Keep the `assumed decision (spec NNNN)` note until `/architect` ratifies it.
- Report decision debt (count, features, `/architect <feature>`) until resolved: work on an `Assumed` spec or `in-progress`/`done` rows still tagged `needs a decision` with no governing spec. Flag conflicting metadata separately. Debt never blocks `done`.
- Only the engineer confirms `done`. Record skipped steps as skipped. `existing` predates the workflow and is untouched by `/develop` and `/sync`.
- `replan` may set a feature dropped from scope to `dropped`, never deletes rows; `dropped` keeps history, excluded from active counts and work; `/develop` and `/sync` skip it.

Workflow tier: recommend one project default at planning (`**Workflow:**` header). Features inherit unless overridden by a heading tag (e.g. `· GA`). Tag only differences.
- **Needs spec (invent test)**: would building this require an unresolved architectural or behavioral decision? Yes or unsure → `Needs spec: yes`, recommend `/architect`. Check provider/library choices, data models, shared patterns, design systems, pages or screens without specs and behavior like search, filtering or recommendations. Routine implementation fully covered by an existing spec, `design.md` or convention → no. At `Beta` and `GA`, scrutinize risk, security, contracts and failure cases more closely. Tier alone never requires a spec.
- Offer a cross-check at every tier, strongly recommending another model at `Beta` and `GA`. The engineer decides.
- **After `/develop`** (the verification tail): `Prototype` = nothing (rely on `/develop`'s own build time self check); `Alpha` = `/check verify`; `Beta` = `/check verify` + `/test`; `GA` = adds a fresh model `/check review` + `/document`.
- **Suggested completion points**: `Prototype` → `/develop` after build and self-check, `Alpha` → `/check verify` on pass, `Beta`/`GA` → `/test` on pass. Only set `done` on confirmation. An `Assumed` spec remains flagged at every tier.

Artifact base: `docs/` by default; if `docs/` is a published docs site (`docusaurus.config.*`, `.vitepress/`, `mkdocs.yml`, Astro Starlight, or Nextra detected), use `.workflow/` (`.workflow/scope/…`). Always follow whichever base already exists (paths here assume `docs/`).

Concurrency: shared across sessions and teammates. Read again immediately before writing; surgical edits only (append rows in order, reconcile changed cells, never rewrite the file); flag rather than clobber unexpected state; append with the next free numbers so adders don't collide.

## Reference files

- `scope-template.md`: format rules, At a glance table, per feature sections (heading + intent + Done when + checkbox tasks + pointer line), brownfield enrollment and epic split shapes, the `## /scope complete` report block. Read it when writing the scope and the report.

## Portability (any OS, any agent)

Any Agent Skills client on macOS, Linux, Windows. Detection snippets are POSIX reference; use your agent's cross platform file tools. Planning runs inline; the two subagents below (Step 1 brownfield code scan, Step 6b sourcing) are optional and capability first, degrade to inline. No interactive picker: ask every panel as plain text, same options.

## Execution

### Step 0: Infer intent & idea check

Check for a scope under the active artifact base. Resolve ownership before writing:

- If `docs/scope/index.md` maps products or legacy workspaces, honor explicit selection. Otherwise use clear feature ownership, then active paths. If inferred signals conflict or remain unclear, ask before writing via a panel with a reasoned recommendation. Edit only the target and its epic index if split. Refresh its link and rollup in the parent index when present.
- Route repo-wide work to `_root` only when implemented and maintained once across independent products. If selected but missing, create `_root/scope.md` from `scope-template.md` and register it in the top index. Use explicit repository-wide workflow and approach defaults (e.g. root `AGENTS.md`), otherwise recommend and confirm each. Never silently copy one product's defaults.

Infer mode (new `_root` counts as existing):

- Scope exists + no argument (or running again, described as "reconcile / what's next") → replan behavior (`modes/replan.md`).
- Scope exists + argument names a single feature → add behavior (`modes/add.md`).
- New product idea without a scope, or a request to plan the next slice with or without an existing scope → plan (`modes/plan.md`).

Ambiguous (a new slice vs a single feature): infer the most likely reading from scope, say which behavior you chose in the report; truly unclear → one line clarifying question.

Plan behavior, no idea given (no argument, no scope to extend): stop and ask before anything else:

"What are you building? Describe the product or the slice of it you want to plan (one or two sentences about what it does and who it's for)."

Wait for the answer; use it as the product idea.

### Step 1: Load the inferred behavior

After Step 0 infers the behavior, read exactly that one mode file and follow it. Do not read the other mode files unless the inferred behavior changes. All common rules above still apply, and `scope-template.md` remains the format reference for any write/report.
