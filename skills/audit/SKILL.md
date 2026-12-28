---
name: audit
allowed-tools: Bash, Read, Grep, Glob, Write, Edit, Agent, AskUserQuestion
description: "Run /audit on a greenfield project, an existing codebase with missing docs, or one area (/audit src/auth) to bootstrap the project's AI context, the AGENTS.md files every later skill reads. Writes tool agnostic AGENTS.md plus thin CLAUDE.md pointers, adding only what is missing; never overwrites curated content."
---

## Output style (plain words, no dashes)

<!-- OUTPUT-STYLE:START -->
Write everything this skill produces, files and messages alike, in plain simple language. Talk to the reader as `you`, warm and direct like a colleague, and present every step as a recommendation they may run or skip, never an order. Keep technical terms that carry real meaning; explain each in plain words. Never use an em dash or an en dash as punctuation; use short sentences, commas, or parentheses. Clear beats clever.
<!-- OUTPUT-STYLE:END -->

## What this skill does

## What this skill does

The context bootstrapper: writes the `AGENTS.md` files every later skill and AI tool reads.

- **New project** (nothing built, or a fresh scaffold): ask for coding standards and tooling, seed root `AGENTS.md` from the answers. Runs after the scaffold (`/scope` → `/architect` decides the stack → scaffold → `/audit`); earlier is premature.
- **Established, undocumented**: scan the project, write root `AGENTS.md` and the nested `<area>/AGENTS.md` files that are warranted.
- **Partially documented**: check the docs against the codebase and propose only what is missing.
- **Mixed** (an established app beside a new one): each workspace gets the treatment its own state calls for.

Never creates specs or makes an architecture decision (/architect), installs or configures project tooling (/develop tooling), maintains files after changes (/sync), or edits scope or spec files (/scope, /architect). An open question that is really architecture (an ORM, a message broker, controllers vs minimal APIs, a hosting provider) goes in the report as `/architect <decision>`, never settled here.

## Context file convention (AGENTS.md is canonical)

Durable context lives in `AGENTS.md` (root and nested), read by every agent. `CLAUDE.md` is only a pointer that imports its sibling `AGENTS.md` (exact body in `agent-prompt.md`); never put content in both. Root stays short and global; nested files only per `Workspaces and areas` below.

## Who approves a write (every phase)

| Write | Rule |
|---|---|
| Root `AGENTS.md` missing | Phase 1: create once the standards are answered. Phase 2: create, no questions. |
| Nested `AGENTS.md` missing | Root created in this run, or the engineer named this area: create. Otherwise (Phase 4): propose first. |
| Any line in a context file that existed before this run, root pointers included | Propose, write only on `Add them now`. |
| A `CLAUDE.md` with its own content | Ask, per `Legacy CLAUDE.md`. |
| A line the code, spec or scope contradicts | Report it, never edit it. |

Group everything needing approval into one proposal, one panel, asked before any of it is written: "I found things missing from your context files. What should I do?" 1. `Add them now` (recommended): apply exactly the listed additions. 2. `Show me the diff`: print each file and exact text, write nothing, then ask again with `Add them now` / `Skip`. 3. `Skip for now`: write none of it. Text the engineer declined goes nowhere else.

The "Drafted by /audit" stamp shows who wrote a file, it never permits overwriting it. Before adding any line, pointer or section, check it is not already there in other words. Nothing missing → write nothing and say the docs are current.

## Portability (any OS, any agent)

- `git` is the only required CLI. Everything else (`node`, `npx`, an SDK, subagents, a picker) is optional: missing → use the fallback, never ask the engineer to install it for `/audit`. Use your agent's own file tools to list, search and check files.
- Bundled files live in this skill's folder: `agent-prompt.md`, `modes/*.md`, `patterns/*.md`. Resolve the folder to an absolute path. Read the mode file when routing, `agent-prompt.md` and any SELECTED preset only at write time.
- No question picker? Ask the same options as plain text and wait for the answer.

## Execution

The main thread asks every question and writes every file. For a large scan only, hand the reading to a read only `scout` (cheapest model, Claude Code: `haiku`, never the session model) that returns a compact map; brief it with the skip and secret rules below. No `scout` type → any read only subagent with that brief; no subagents → read directly, sampling. Never report a scan that did not run.

### `Pre-flight` (main thread does this before anything else)

**What to skip.** Vendored and generated output never counts as code, evidence or an area: `node_modules`, `.git`, `.next`, `dist`, `build`, `.vs`, `TestResults`, and `bin` / `obj` beside a .NET project. In a git repo, `git ls-files --cached --others --exclude-standard` gives the real files. A folder with one of those names holding tracked, hand written source is source, so keep it.

**Secrets.** Config is read for its shape, never its values. For `.env*`, `appsettings*.json`, `NuGet.config`, `.npmrc`, local settings, CI and compose files: prefer a template (`.env.example`) or search for key names only. Leave these files out of any bulk read, and mask values when you must read one (CI steps, say). Never open a private key or certificate. Write key names (`ConnectionStrings:Default`), never a value, not even a shortened one, into a file, the report, a subagent brief or a search query. A real looking secret in a tracked file → name the file and key in the report.

**Signals.** Gather:

1. Context files: root `AGENTS.md` present → `ROOT_EXISTS`; only a `CLAUDE.md` with its own content → `ROOT_LEGACY`; neither → `ROOT_MISSING`. List nested ones too.
2. Workspaces and areas (below), from manifests and entry points: `package.json`, `*.sln` / `*.slnx` / `*.csproj` / `*.fsproj`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `composer.json`, `pubspec.yaml`, `mix.exs`, `Gemfile`, `pom.xml` / `build.gradle*`, and others you recognise. No manifest → source files in any language.
3. Governing records (below).
4. Maturity of each workspace (below).

**Workspaces and areas.** A workspace is something developed on its own: it runs (web app, API, worker, CLI) or is a shared package other workspaces consume through a manifest of its own.
- JavaScript: each member of `pnpm-workspace.yaml`, `turbo.json`, `nx.json` or a `workspaces` field (usually `apps/*`, `packages/*`), plus any app folder with its own `package.json`, marker or not.
- .NET: a solution is one workspace. Its class libraries, layers and test projects are internal, joined by `ProjectReference`. A second runnable project (Web or Worker SDK, or `OutputType` `Exe`) inside it is its own area only when it has different commands, runtime needs or rules to record.
- Any folder names and any mix of languages count. One workspace at the repo root → a single project, no nested stub.
- Several frameworks, services, manifests or solutions do not mean several products. Independent products are what the scope index lists, or what the engineer says.

**Governing records.** Base: `.workflow/` when it exists or `docs/` is a published docs site, else `docs/`; follow whichever already holds the records.
- Scope: `<base>/scope/scope.md`, or `index.md` (one product split into epics, or a map to `<base>/scope/<product>/`, `_root/` for shared repo work, or older per workspace folders). Pick the product by the engineer's words, then the `code in` pointers, then paths. Still unclear → ask. Take its `**Build approach:**` and `**Constraints:**`. A constraint is a mandate; a preference in the prose is not.
- Stack spec: the one linked from that scope's stack feature, else in the matching folder (`<base>/specs/`, `<base>/specs/<product>/`) one with `## Proposed stack`. A folder spec → its `index.md`, plus the one child that covers this workspace. `Superseded by` → follow to the replacement. Never use another product's spec because the heading matches.
- Status tracks the build, not agreement: a scope linked spec is settled even while `Proposed`; `Assumed` is in use but note it still needs `/architect` to ratify; an unlinked `Proposed` draft is not settled, so confirm it.

**Maturity, per workspace.** Judge what is implemented, ignoring what the stack's template generates (starter page, counter, `WeatherForecast`, a worker that only logs):
- `established`: real product behavior exists (domain rules, business endpoints or screens, persistence, integrations, tests of them).
- `new`: empty, or only template output and configuration.
- `unclear`: the evidence truly conflicts.

A manifest, spec, scope row, file count or commit count alone decides nothing: a spec beside real features is still `established`, a one commit import can be too, and a scaffold with many files is still `new`.

**Pick the phase**, first match wins:

| Condition | Phase |
|---|---|
| Area path given as argument | Phase 3 → `modes/area.md` |
| `ROOT_EXISTS` (or `ROOT_LEGACY`, handled first) | Phase 4 → `modes/gapfill.md` |
| Any workspace `unclear` | Phase 0 below, for that workspace only |
| At least one workspace `established` | Phase 2 → `modes/whole-repo.md` |
| Everything `new` | Phase 1 → `modes/greenfield.md` |

**New workspace beside established ones.** In Phase 2, 3 or 4, when a workspace in play is `new` and its standards are not recorded, also read `modes/greenfield.md` and ask its questions for that workspace only. Repo wide choices already settled (git, commits, CI) are not asked again, and another workspace's rules are never copied in as its defaults. Everything else stays with the phase you are in.

Read only the mode files that apply. `modes/tool-skills.md` is read for new workspaces and Phase 2.

### Phase 0: Classify (only when `unclear`)

Ask once, marking `(recommended)` by the stronger signal:
- question: "I can't tell if <this project, or the workspace> is new or already established (<the conflicting evidence>). Which is it?"
- header: "Project state"
- options: 1. `New project`, "I'll ask for your coding standards and seed the context." → `new`. 2. `Existing codebase`, "I'll scan what's here and document it." → `established`. Then use the table.

### Legacy CLAUDE.md (any phase, root or nested)

- Imports or links `AGENTS.md` → a valid pointer, leave it alone, even if worded differently.
- Content but no `AGENTS.md` → ask: "I found a `CLAUDE.md` with project context but no `AGENTS.md`. I'll move its content into a new `AGENTS.md` (so all tools read it) and replace `CLAUDE.md` with a pointer. Proceed?" Yes → copy it verbatim, write the pointer, continue as Phase 4. No → leave it as it is, treat it as the root doc for reading, create no root `AGENTS.md` beside it, and put what you would have added in the report.
- Both hold real content → change neither. Ask: `Add the import, keep everything` (recommended: put `@AGENTS.md` at the top of `CLAUDE.md`) · `Leave both`. Lines that disagree go under contradictions.

### After all phases

If an `AGENTS.md` that should exist is missing or empty, say so and write it again. Otherwise relay the report from `agent-prompt.md`. Next step: the first unticked box of the tooling feature, usually `/develop tooling`, when any tooling is marked `install`; nothing marked `install` → say there is nothing to install and name the next scope step. Recording a choice is not installing it.
