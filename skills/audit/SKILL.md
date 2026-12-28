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

The context bootstrapper: writes the `AGENTS.md` files every later skill and AI tool reads.

- **New project** (nothing built, or a fresh scaffold): ask for standards and tooling, seed the files from the answers. Runs after the scaffold (`/scope` → `/architect` decides the stack → scaffold → `/audit`); earlier is premature.
- **Established, undocumented**: scan it, write root and the nested files that are warranted.
- **Partially documented**: propose only what is missing.
- **Mixed** (an established app beside a new one): each workspace gets the treatment its own state calls for.

Never creates specs or makes an architecture decision (/architect), installs or configures project tooling (/develop tooling) or a test runner (/test), maintains files after changes (/sync), or edits scope or spec files (/scope, /architect). An open question that is really architecture (an ORM, a message broker, controllers vs minimal APIs, a hosting provider) goes in the report as `/architect <decision>`, never settled here.

## Context file convention (AGENTS.md is canonical)

Durable context lives in `AGENTS.md` (root and nested), read by every agent. `CLAUDE.md` only imports its sibling (exact body in `agent-prompt.md`); never put content in both. Root stays short and global.

## Who approves a write (every phase)

| Write | Rule |
|---|---|
| Root `AGENTS.md` missing | Phase 1: create once the standards are answered. Phase 2: create, no questions. |
| Nested `AGENTS.md` missing | Phase 1 or 2, or the area the engineer named: create. Phase 4, also right after a migration: propose first. |
| `CLAUDE.md` pointer missing | Goes with its `AGENTS.md`: created beside a new one, proposed beside one that existed. |
| Any line in a context file that existed before this run, root pointers included | Propose, write only on `Add them now`. |
| A `CLAUDE.md` that already exists | Per `Legacy CLAUDE.md`, which wins over the rows above. |
| A line the code, spec or scope contradicts | Report it, never edit it. |

The phase decides, never maturity: a `new` workspace adds questions, not permission to write.

Group everything needing approval into one proposal, one panel, asked before any of it is written: "I found things missing from your context files. What should I do?" 1. `Add them now` (recommended): apply exactly the listed additions. 2. `Show me the diff`: print each file and exact text, write nothing, then ask again with `Add them now` / `Skip`. 3. `Skip for now`: write none of it. Declined text goes nowhere else, and no answer is not approval. In Phase 3, if the named area's new files are already written, say so and that `Skip` only leaves out the listed changes.

The "Drafted by /audit" stamp shows who wrote a file, it never permits overwriting it. Before adding any line, pointer or section, check it is not already there in other words. Nothing missing or contradicted → write nothing and say the docs are current.

## Portability (any OS, any agent)

- `git` is the only required CLI. Everything else (`node`, `npx`, an SDK, subagents, a picker) is optional: missing → use the fallback, never ask the engineer to install it for `/audit`. List, search and check files with your agent's own file tools.
- Bundled files live in this skill's folder: `agent-prompt.md`, `modes/*.md`, `patterns/*.md`. Resolve the folder to an absolute path. Read the mode file when routing, `agent-prompt.md` and any SELECTED preset only at write time.
- No question picker? Ask the same options as plain text and wait for the answer.

## Execution

The main thread asks every question and writes every file. For a large scan only, hand the reading to a read only `scout` (cheapest model, Claude Code: `haiku`, never the session model) that returns a compact map; brief it with the skip and secret rules below. No `scout` type → any read only subagent with that brief; no subagents → read directly, sampling. Never report a scan that did not run.

### `Pre-flight` (main thread does this before anything else)

**Area argument.** Check the path first. Not there → say "Path `<area>` not found. Check the path and try again." and stop: no scan, no questions, no writes.

**What to skip.** Vendored and generated output never counts as code, evidence or an area: `node_modules`, `.git`, `.next`, `dist`, `build`, `.vs`, `TestResults`, and `bin` / `obj` beside a .NET project. In a git repo, `git ls-files --cached --others --exclude-standard` gives the real files. A folder with one of those names holding tracked, hand written source is source, so keep it.

**Secrets.** Config is read for its shape, never its values. For `.env*`, `appsettings*.json`, `NuGet.config`, `.npmrc`, local settings, CI and compose files: prefer a template (`.env.example`) or search for key names only. Leave these files out of any bulk read, and mask values when you must read one (CI steps, say). Never open a private key or certificate. Write key names (`ConnectionStrings:Default`), never a value, not even a shortened one, into a file, proposal, diff, report, subagent brief or search query. A real looking secret in a tracked file → name the file and key in the report.

Context files can hold secrets too. Before opening or handing over an existing `CLAUDE.md` or `AGENTS.md`, search it for credential assignments, token prefixes, URLs with a password and private key headers, printing only line numbers and key names (match up to the `=` or `:`, never the value), then read around the hits. A bare name or obvious placeholder is not a secret; cannot tell without printing it → treat it as one.

**Signals.** Gather:

1. Context files: root `AGENTS.md` present → `ROOT_EXISTS`; only a `CLAUDE.md` with its own content and no import → `ROOT_LEGACY`; anything else → `ROOT_MISSING`. List nested ones too.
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

**New workspace beside established ones.** In Phase 2, 3 or 4, when a workspace in play is `new` and its standards are not recorded, also read `modes/greenfield.md` and ask its questions for that workspace only. Another workspace's rules are never copied in as its defaults.

Read only the mode files that apply. `modes/tool-skills.md` is read for new workspaces and Phase 2.

### Phase 0: Classify (only when `unclear`)

Ask once, marking `(recommended)` by the stronger signal:
- question: "I can't tell if <this project, or the workspace> is new or already established (<the conflicting evidence>). Which is it?"
- header: "Project state"
- options: 1. `New project`, "I'll ask for your coding standards and seed the context." → `new`. 2. `Existing codebase`, "I'll scan what's here and document it." → `established`. Then use the table.

### Legacy CLAUDE.md (any phase, root or nested)

A pointer is a real import, `@AGENTS.md` or `@./AGENTS.md` in the text (or a symlink to `AGENTS.md`). A Markdown link, a mention or a code example is not one. First match wins:

- Has the import → leave the file alone, its own lines included. Target missing → a broken pointer: create or propose that `AGENTS.md` per the table.
- `AGENTS.md` exists, no import → change neither. Ask: `Add the import, keep everything` (recommended: put `@AGENTS.md` at the top of `CLAUDE.md`) · `Leave both`.
- No `AGENTS.md`, and only a link or mention here → create or propose `AGENTS.md` per the table, and propose the import.
- No `AGENTS.md`, content with a suspected secret → do not migrate. Name the file and key, say a move would copy the secret, and ask: `Leave it as it is` (recommended: move the secret out, then run `/audit` again) · `Move everything except <key names>` (those values are dropped, so save them first). A yes to an ordinary migration never covers this.
- No `AGENTS.md`, other content → ask: "I found a `CLAUDE.md` with project context but no `AGENTS.md`. I'll move its content there, so all tools read it, and replace `CLAUDE.md` with a pointer. Proceed?" Yes → copy it verbatim and write the pointer. After a root migration continue as Phase 4, or Phase 3 when an area was named.

Left as it is, or no answer → keep it unchanged, read it as that folder's doc, create no `AGENTS.md` beside it, and put what you would have added in the report. The rest of the audit goes on.

### After all phases

If a file you were cleared to write is missing or empty, say so and write it again. One that was skipped, declined or blocked stays that way. Then relay the report from `agent-prompt.md`.

**Next step** (a suggestion, never a gate). Read the product's scope and `## Tooling` as now written, at root and in every workspace. First match wins:

1. Project tooling marked `install` → `/develop tooling`, naming the workspaces. No scaffold yet → that first. A test runner never counts.
2. Tooling still open (`undecided`, expected by the scope but never decided, or decided but not written because it was declined or blocked) → name it, then the first scope step that does not depend on it.
3. Nothing to install, but the scope's audit or tooling box is still open → `/scope` to reconcile it. Say what is configured, deferred or declined.
4. Otherwise → the scope's next unticked box. No scope → `/scope` to plan, or `/develop <change>` for a single change.

`configured` means found in the repo, not run or verified.
