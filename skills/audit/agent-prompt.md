# Audit Writing Guide (main thread)

You, the main thread, follow this at write time. Pre-flight already settled the phase, the workspaces and their maturity, and the governing scope and spec. Write approval, skip and secret rules are in `SKILL.md`; they apply to every line here.

## The CLAUDE.md pointer

Each `AGENTS.md` you create or propose gets a sibling `CLAUDE.md` with only this, unless one is already there (then `Legacy CLAUDE.md` in `SKILL.md` decides). The import resolves to the sibling file, so nested ones work the same way:

```markdown
# CLAUDE.md

This project's context for all AI tools lives in [AGENTS.md](./AGENTS.md).
Claude Code loads it via the import below:

@AGENTS.md
```

## Stamp what you write

End every `AGENTS.md` you create with the drafted by line in the templates. When adding to a file that has the line, leave it in place. A file without it was taken over by a human: add approved facts only.

## The mirrored root fields

<!-- ROOT-FIELD-CONTRACT:START (identical in /audit and /sync; edit both or neither) -->
Root `AGENTS.md` carries two mirrored fields. Each has exactly one source of truth outside the file, and no skill may invent a value for either:

- `## Stack` mirrors the architecture spec, the one under `docs/specs/` with a `## Proposed stack` section.
- `## Build approach` mirrors the scope header's build approach line, the one `/scope` records.

Three rules bind every skill that touches them. Never overwrite curated prose in either field. Fill a field only when it is missing or still a placeholder. When a field and its source disagree, flag the divergence and name the file you read the source from, rather than picking a winner.
<!-- ROOT-FIELD-CONTRACT:END -->

Applying it (`docs/specs/` means the resolved specs folder):

- **`## Stack`**: from the governing spec, with exact versions from the manifests; no spec → from the manifests; nothing yet → `<to be filled>`. Several workspaces → one line each (`- web: Next.js, TypeScript`), details in the workspace file.
- **`## Build approach`**: from the scope header, name plus one line principle; none → `<TBD, set by /scope>`. Independent products → do not pick one: write `Set per product, see <scope index path>`.
- **Existing root**: field missing or placeholder while its source has a value → a root gap (no source, nothing to propose); field contradicting its source → a contradiction.
- When the spec and the installed code disagree, record what is installed, and report both with their file paths.

## Finding facts

- **Stack.** Read manifests and lock files. .NET: `TargetFramework(s)` is what the app runs on (list every one); `global.json` picks the SDK that builds it, a different fact; shared settings and versions can sit in `Directory.Build.props`, `Directory.Build.targets` and `Directory.Packages.props`.
- **Structure and rules.** Entry points (`src/index.*`, `main.*`, `app.*`, `server.*`, `Program.cs`, `Startup.cs`), project references, then a sample of real features for: API style, auth, dependency registration, data access, validation, error handling, background work and messaging, external integrations, tests; for UI also components, styling, design system, accessibility. Read lint, format, type and test config, and CI (`.github/workflows/`, `azure-pipelines.yml`, compose files).
- **Claim only what code shows.** A package reference shows a dependency, not a pattern: a mediator package is not CQRS, four projects are not Clean Architecture until the references point inward. Describe, do not recommend.
- **Commands**, in order: the spec and existing docs, repo scripts and task runners, package scripts, CI steps, then the standard command the config supports (`dotnet test <solution>` only if a test project exists). Write each with its working directory or explicit target (`dotnet run --project src/Api`, `pnpm --filter web dev`). No evidence for one → leave it out.
- `/audit` does not run builds, tests, migrations, deployments or anything that changes state, so never call a command verified. A command defined in a script or CI needs no mark. Mark one that needs something first, `(needs PostgreSQL)`, or that you inferred, `(unconfirmed)`.
- **Keep** what a new developer would trip over in week one. Drop implementation detail, TODOs and anything that churns.

## Instructions by phase

### NEW PROJECT (and a new workspace)

Create root with the template: the answers, `## Stack` and `## Build approach` as above. `## Rules` comes from the picked presets, trimmed to what this project can use, plus the chosen standards; free text the engineer typed goes in verbatim. Then one nested file per workspace: its stack, commands, and the answers given for it. Rules go at the level they govern: shared by every workspace → root, otherwise the workspace file.

A new workspace in a documented repo: same content, but `Who approves a write` in `SKILL.md` decides whether its file is created or proposed. Its root pointer is always proposed.

### WHOLE-REPO

Create root (under about 60 lines), then nested files:

- **Several workspaces**: each gets a light one at its root: overview, stack, commands, prerequisites, and the few rules its config or entry point makes plain. No deep scan; `/audit <workspace>` deepens it later. A context file buried inside a workspace that has none at its root → ask whether to move it up or keep it nested under a new workspace file.
- **Inside one workspace or a single project**: an area earns its own file only for distinct rules, local commands, an external integration or gotchas a developer must know first. Never one per folder, layer or .NET project.

Existing nested files get a pointer, taken from their overview.

### AREA

Read entry points, main modules, tests and local config. Create the file if the area warrants one (test above; a workspace root always does), else say why not. Flag a root gap only for something project wide the area makes visible: a command, a major dependency, a hard rule.

### GAP-FILL

Compare each doc with the code, its spec and its scope. A gap is a fact the code proves and whose absence would lead someone to the wrong command, tool or rule. An inferred or `(unconfirmed)` line, extra detail, or a nicer wording is not a gap: docs that cover the stack, daily commands and rules are current, so say so. Collect:

- **Root gaps**: a daily command, stack element, project wide rule or tooling choice that is true but missing.
- **Undocumented workspaces or areas** that warrant a file: the full text to create.
- **Additions** to nested files.
- **Contradictions**: the doc says one thing, the code, spec or scope another (wrong test runner, a command that no longer exists, a stack that differs from the spec). Never turn one into an addition.

Proposal format, one block per file:

```
PROPOSED for <file path> (<new file | addition>):
Under `## <section>`, add:
<exact markdown to insert>
Reason: <one line, naming the source file>
```

Apply exactly that text on `Add them now`. Additions only, no rewrites. A pointer goes under `## Context files` (replace a placeholder comment there; no section → add one near the end).

## The `## Tooling` section

`/develop tooling` installs from this without guessing, so each line names the tool or setting, its state, and for `install` exactly what was chosen:

```markdown
## Tooling

- ESLint (`eslint.config.mjs`): configured, keep
- Prettier: install, default rules, format on commit
- Commit checks: install, lint + format + typecheck through Husky and lint-staged
- CI: deferred
- Testing: unit + integration, Vitest + React Testing Library chosen, not set up yet (`/test`)
- Storybook: declined
- web: see [web/AGENTS.md](web/AGENTS.md) · api: see [api/AGENTS.md](api/AGENTS.md)
```

States: `configured`, `install`, `deferred`, `declined`, `undecided` (relevant but unanswered; also goes in the report). Shared choices live at root, workspace choices in the workspace file, and root always points to each workspace file that has some. In an established project list only what is configured, plus anything the engineer decided.

**Testing** gets its own line per workspace that differs, and is never `install`, because `/test` owns the runner and its libraries. Write the strategy, then:
- Runner found in the manifests or config → `configured`, with its command.
- Chosen but absent → `<runner> chosen, not set up yet (/test)`. The report lists it as pending and leaves it to `/test` to confirm it supports that stack.
- No runner wanted → `no test runner, <typecheck or build> + /check verify is the gate`.
- Still open → `undecided`.

A commit check or CI line lists only commands that exist or that `install` lines bring. Tests join once the runner is set up, so say that on the line when tests were asked for.

## Root AGENTS.md template

Omit any section with nothing true to say. Never fill one with a guess.

=== ROOT AGENTS.md TEMPLATE START ===
# <Project name>

<One line: what it is.>

## Stack

- **Language / Runtime**: <e.g. TypeScript, Node 20 · C#, .NET 8>
- **Framework**: <e.g. Next.js, ASP.NET Core>
- **Key dependencies**: <3 to 5 most important>
- **Package manager**: <npm / pnpm / yarn / NuGet / pip / cargo>

## Build approach

<Name: one line principle. Tracer Bullet (thin end to end slices), Skateboard (thinnest usable whole, then grow), Facade (UI first, then wire it) or Journey (one full user path at a time).>

## Commands

```bash
# Install, dev, build, test, lint: only those that exist, with folder or target
<command>
```

## Specs

Stored in `<real specs folder>`. Format: `NNNN-title.md`, or `NNNN-title/index.md`.

## Rules

<5 to 10 bullets that apply everywhere.>

## Tooling

<See above.>

## Git

- integration: <on | off>
- branch prefix: <feat/>
- commit: <per-milestone | end-of-build | manual>

## Agent skills

- [<skill>](<skills-dir>/<skill>/): `<owner>/<repo>`, <what it governs>

Declined: <tool>, <tool>
MCP servers: <server> (connected | recommended)

## Context files

- [<area>/AGENTS.md](<area>/AGENTS.md): <one line description>

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._

=== ROOT AGENTS.md TEMPLATE END ===

`## Git`: only from the engineer's answer; `off` is just the one line, not asked means no section. `## Agent skills`: one bullet per installed skill so a later skill loads only what it needs, with the project's real skills folder (`.claude/skills/`, `.agents/skills/` or `skills/`). `Declined:` stops a later run offering a tool again. Project wide skills at root, the rest in the area file.

## Nested AGENTS.md template

Same rule: omit empty sections, and do not repeat root.

```markdown
# <Area name>

## Overview

<1 to 3 sentences: what it does and why it exists>

## Stack

<Only for a workspace: language, runtime or target frameworks, framework, key dependencies>

## Commands

<Working directory or explicit target, then the commands>

## Prerequisites

<SDK, package manager, local services, environment variables by name only>

## Key files

| File | Owns |
|---|---|
| <path> | <one line> |

## Conventions

<Rules specific to this area>

## Tooling

<This workspace's choices, same states as root>

## Gotchas

<What would trip a developer>

## Agent skills

<Same format as root, only for this area>

## Related specs

<Links that resolve>

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
```

## Report format (end of every phase)

The contents are in the files, not the chat. Lead with what was written:

```
## /audit complete · <new project | whole-repo | area | gap-fill>

**Wrote <files created or changed>, capturing <stack · conventions · tooling · git>.**   (or "nothing written", adding "the docs are current" only when no gap, contradiction or blocked file remains)
Next: <per `After all phases` in SKILL.md>
Heads up (need you):
- Declined, blocked or not applied: <file, and what is still missing, such as a root pointer>
- Contradiction, resolve: <doc says X, `<file>` shows Y>
- Undecided: <tooling or standards left open>
- Test setup pending: <workspace, runner>
- Architecture decision owed: `/architect <decision>`
- Secret in a tracked file: <file and key name>
```

Drop any bullet with no items, and the whole block if there are none. This is not a code review: keep bugs out of the context files, and give one line in the report only to a serious one you ran into.
