---
name: workflow
allowed-tools: Read, Grep, Glob, AskUserQuestion
description: "Run /workflow to choose a tailored JS Mastery engineering workflow before starting a project, feature, or bug fix. Ask for the case, inspect available project context read only, and recommend the ordered skills and conditional quality gates without executing them or imposing a rigor tier."
---

# Workflow selector

This skill is an advisory entry point to the nine original skills. It defines the sequence for the current task, not a new engineering process. Respond in the user's language, with simple, concise instructions. Never implement, write repository files, run a skill's execution steps, install tools, create branches, commit, push, open a PR, or change the project's chosen rigor here. Read only context inspection is allowed. A recommendation is not authorization to execute it.

## 1. Identify the case

When invoked without a clearly specified case, ask which of these five situations applies:

1. New project from scratch (greenfield).
2. New feature in a documented project.
3. New feature in an undocumented project (often legacy).
4. Bug fix in a documented project.
5. Bug fix in an undocumented project (often legacy).

Allow the engineer to answer with a number, plain description, or say that they do not know whether the project is documented. Use an interactive picker if available, otherwise a concise text question. If a case or task has already been supplied, do not ask for it again. Ask for a short description of the target project, feature or bug if missing; ask for the repository/workspace or affected area only when necessary to make the recommendation useful. Never require the engineer to pick a rigor tier in this skill. If the engineer cannot provide context, give a conditional plan and disclose unknowns rather than inventing facts.

## 2. Check context, read only

If a repository is accessible, inspect only relevant context before recommending the plan. Use root and relevant nested `AGENTS.md`, legacy `CLAUDE.md`, applicable `docs/scope/` or `.workflow/scope/`, and matching specs under `docs/specs/` or `.workflow/specs/`. Respect the monorepo workspace and existing artifact base. Inspect a manifest or source layout only as needed to distinguish an existing codebase from a scaffold or empty project. Do not scan an entire codebase for this selector; delegate full mapping to `/audit`.

Classify context as present and applicable, partial/stale, absent, or unknown. A README alone is not equivalent to this plugin's durable context. A missing feature spec alone does not mean a whole project is undocumented. If a root context exists but the affected area lacks meaningful documentation, recommend targeted `/audit <area>` only when warranted; if root context is missing, recommend `/audit` (whole-repo bootstrap for existing code). A legacy CLAUDE.md without canonical AGENTS.md calls for `/audit`, which owns migration and permission handling. Do not assume absent documentation just because you cannot access the repository. If the observed context contradicts the selected scenario, explain and recommend the matching variant.

## 3. Choose the sequence

Read the relevant sibling SKILL.md instructions if any routing decision is uncertain, especially scope, audit, architect, develop, debug, check, test and sync. Their current contracts take precedence over this advisory summary. Each arrow below means a subsequent recommended skill invocation, not an instruction to invoke it automatically.

### Case 1: Greenfield

`/scope <product>` → `/architect <stack and architecture>` → `/develop scaffold` → `/audit` → `/develop tooling` → feature cycle → `/sync` after completed changes.

Scope determines the product roadmap, foundation tasks, build approach and recommended rigor. The stack decision must precede scaffolding, and audit must follow scaffolding, not precede it. Tooling installation follows audit. If the product has meaningful UI, plan the design system and UI foundation as ordered by scope before dependent pages. For each feature, use `/architect <feature>` if a decision/spec is owed; then `/develop <feature>` → the native rigor tail → `/sync` around completion/merge. Resume from existing completed milestones rather than redoing them. Use bare `/scope` periodically to reconcile and plan the next slice.

### Case 2: Feature, documented project

`/scope <feature>` if not enrolled (if no scope exists, `/scope` to plan the relevant slice) → `/architect <feature>` if a load bearing decision is owed → `/develop <feature>` → native rigor tail → `/sync`.

Skip scope enrollment if the row already exists, and skip architect if an adequate accepted decision/spec or existing conventions resolve the requirements; do not bypass develop's gate. If a relevant context gap exists, prepend targeted audit as described above. For a trivial change with clear requirements, do not create a redundant spec.

### Case 3: Feature, undocumented existing project

`/audit` → `/scope` for the relevant brownfield slice (or `/scope <feature>` if a scope already exists) → conditional `/architect <feature>` → `/develop <feature>` → native rigor tail → `/sync`.

Audit captures the actual architecture and conventions without redesigning the system. Brownfield scope distinguishes existing, in-progress and planned features. Avoid retroactive specs for unrelated features. If audit reveals the context is already adequate, continue with case 2.

### Case 4: Bug, documented project

`/debug <bug>` → `/test <target>` if a regression test is still needed → complementary `/check verify <target>` and/or `/check review <target>` as warranted by risk, existing workflow and native skill guidance → `/document pr` when warranted by the workflow/delivery → `/sync` around completion.

Debug reproduces, localizes, hypothesizes, tests, minimally fixes and verifies; it may write a failing then passing regression test inline. Do not duplicate the regression test if already covered. If the project has intentionally chosen a gate only test setup, honor `/test` and report the limitation. No full scope or new spec for an ordinary bug. If an incorrect architectural decision is the cause, route to `/architect` for the decision, then `/develop` if the new design requires implementation; rerun the relevant verification and regression steps. If the reported bug actually requests new behavior, use the feature route instead.

### Case 5: Bug, undocumented existing project

`/audit` → case 4 bug cycle. Do not require a product wide scope or retroactive specs just to fix a bug. For partially documented projects, audit only the area with the context gap when appropriate. Explain any emergency fast path as a deliberate exception, not the normal sequence.

## 4. Resolve validation dynamically

Do not impose GA or any other tier, overwrite a tier, or infer one from the word legacy alone. For features, read the feature override first, then project `**Workflow:**` default; if not recorded, let `/scope` recommend one or `/develop` infer it. If a tier is observed, show its actual tail. Otherwise say it will be determined by the native skill and show this mapping only as a conditional reference:

- Prototype: develop's build time self check; no separate mandatory verification tail.
- Alpha: `/check verify`.
- Beta: `/check verify` → `/test`.
- GA: `/check verify` → `/test` → `/check review` (fresh model where available) → `/document` (type appropriate to delivery, usually `pr`).

`/sync` is the separate closing maintenance skill, after a completed change around merge. It reconciles existing context, scope and spec statuses, not spec contents; if nothing needs syncing it reports that. Do not claim that `/develop` automatically runs the other skills; follow its recommendations and their own confirmation gates. Do not claim a bug must have a scope tier: debug has its own loop and regression requirement; use relevant existing tier/risk for complementary gates, not a fixed all bugs tail.

If the native skill reports a failed runtime check, return to `/debug` for wrong behavior or `/develop` for missing functionality; an unresolved decision goes to `/architect`. Failed tests require diagnosing the code versus the test, then rerunning the applicable gates. Review findings require appropriate fixes followed by impacted verification, tests and renewed review. Blocked or not run checks are not passes. Never recommend silently skipping user confirmations required by the underlying skills. No unbounded retry loop; surface persistent blockers.

## 5. Present the recommendation and stop

Return a compact result in the user's language:

- Case and target.
- Context status and evidence (or explicit unknowns), including applicable scope/spec and recorded rigor if present.
- Ordered workflow, using real `/skill` commands with concrete target arguments when known. Label conditional steps and why they apply or can be skipped.
- Validation tail or native decision point; note any regression, review or document requirements relevant to this task.
- Next recommended command, ready to copy. Note what should be repeated per feature or after failed checks if relevant.

Do not start the workflow. If the user later explicitly asks to execute it, hand control to the corresponding original skill and follow its instructions. Do not pretend a skill was invoked or a file inspected if it was not. The selector creates no project artifacts and leaves all original skill responsibilities intact.
