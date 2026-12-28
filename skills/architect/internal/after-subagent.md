# Architect Main Flow: after the spec is written

You wrote the spec on the main thread. Now check it, offer a cross check, get it confirmed, and only then touch anything that governs. Never fetch the spec's links again.

**Did the write land?** A create, supersede or document file that is missing or empty → report it and write it again. An update or ratify has no write yet: the pending changes are what you check and present below.

## 1. Check your own work

Read the draft again (`index.md` and `rationale.md` for a directory). Check only what this kind of spec carries:

| Kind | Must be there and filled |
|---|---|
| Every spec | Reads complete to an agent that never saw this chat (*A stranger must be able to build it* in `agent-prompt.md`). `## Summary`, `## Context`, `## Options considered` (or the line saying none were documented), `## Decision`, `## Rationale`, `## Consequences`. A directory `index.md` has the `## Rationale` pointer; an umbrella's `## Structure` links every child. |
| Buildable | `## Requirements` with numbered criteria, `## Feature design`, `## Build plan`, scenarios mapped to criteria. Every criterion has a task and every task a criterion. Every value a criterion needs has a source. Fields that do not apply follow *Applicability* in `agent-prompt.md`. |
| Buildable, screens | **UI design** holds the design source with its location, and every choice confirmed in the page design stage. |
| Buildable, several workspaces | Each contract has one owner, tasks are tagged, and one task and one scenario prove the sides together. |
| Enhancement with a non trivial move | `## Migration plan`: owner, order, compatibility, and honest limits on rollback. |
| ARCHITECTURE | `## Proposed stack` with settled choices only. No build plan, no invented criteria; strip any that crept in. |
| CROSS-CUTTING | `## Standard definition`, starting with where it applies. No build plan. |
| Documents what exists | What was built, and the engineer's own reasons. No build plan. |

A section left out because it does not apply is complete: never report it. A needed one that is blank → fix it from the answers you have, or, if the answer is missing, ask. Still open → add to the presentation: `⚠️ Incomplete: <section>, <what is missing>`, and do not call the spec ready to build.

## 2. Cross check (offer it, always)

An independent model catches load bearing gaps the author is blind to. **Always ASK; never run it or skip it on the engineer's behalf.** The recommendation follows the feature's effective tier (its own tag, else the scope's `**Workflow:**` default):
- **`GA` or `Beta`** → `Another model`, strongly.
- **`Alpha`** → `Another model`, firmly for a foundational or risky spec, without a push otherwise.
- **`Prototype`, or no scope row** → `Skip` (or `Same model` for a foundational spec).

- **question**: "Cross check this spec before you review it? (Recommended: `<tier-based pick>`.)"
- **header**: "Cross check"
- `Another model`: a read only critique by a different, capable model, which catches what the author is blind to.
- `Same model`: a read only critique by this same model, with fresh eyes.
- `I'll review it myself`: no AI critique.
- `Skip`: go straight to accept.

**Another model / Same model** → spawn a READ-ONLY subagent, model set explicitly, with the spec path (plus the pending changes for an update or ratify), the engineer's mandates, and the governing specs it must respect. It writes nothing and fetches no links. Brief it with two jobs, and to skip any point the feature does not have:
1. **Decision completeness (the primary job).** Values an action, job or read must produce whose source the spec does not name, and decisions the builder would have to invent.
2. **Soundness.**
   - Criteria, tasks and scenarios trace to each other, and the task order is feasible.
   - Mandates and governing decisions are respected.
   - Sides of each contract agree on fields, types, null, dates, money, enums and errors, and each contract has an owner.
   - State changes, access rules, concurrency, duplicates and the important failure paths are defined.
   - Confirmed design choices are in **UI design**.
   - The migration order, compatibility and rollback claims hold.
   - A materially simpler option would meet the same criteria.

**Can't do what was picked?** No way to select another model, or no subagents → say so and ask again with what is possible (`Same model`, which without subagents is an inline pass, `I'll review it myself`, `Skip`). Never swap one for another silently, and never call a same model pass independent.

Surface the findings as a short note. **A gap that is a decision belongs to the engineer:** list each with the resolution you recommend, then ask: `Apply the recommended fixes` (recommended) · `Let me answer each one` · `Leave them, I'll decide later`. Wording fixes that decide nothing you may make and mention. The cross check never accepts the spec.

## 3. Confirm

Show the path, then:

```
Decision: <one line>
Key tradeoff: <one line>
Changes: <update or ratify only: each change as old → new, plus what stays>
Settled without asking: <points worth a look, or omit>
Cross-check: <verdict + issues · "you're reviewing it yourself" · "skipped">
```

- **question**: "Accept this spec, or change it?" · **header**: "spec"
- `Accept, looks solid (recommended)` · `Change something, I'll tell you what` · `Rethink the approach` · `Don't adopt it`

Recommend `Change something` instead while anything is `⚠️ Incomplete`. **Change** → targeted edits to what they name (a Premise note they disagree with is removed), never a rewrite. **Rethink** → back to the relevant stages. Then the SAME panel again, until Accept or Don't adopt. No answer is not acceptance.

**Don't adopt it** → everything that governed before still does. Drop a pending update or ratify. A new file: ask `Keep it as a draft` (recommended; add `> Not adopted (<date>). <link to what still governs, if any>` under its Status line) · `Delete it`. Leave the scope alone and stop.

## 4. On Accept: settle the row first, then write

Read the scope row and any spec you are about to change again; someone may have moved them. Unexpected state → flag, don't clobber.

**Which row?** Reuse the pre-flight match.
- **Status `planned` or `in-progress`, or any status when the spec brings no new work** (a ratified assumption that held, a correction to the record) → use it.
- **Status `done`, `existing` or `dropped`, and this spec brings new work** → that status is the engineer's, so ask before writing: `Track the change as a new feature` · `Reopen <feature>`. Recommend Reopen when the spec corrects that feature's own design or revives a dropped one, else the new feature. A reopened row goes to `in-progress`. A new feature gets its own row and its own spec (a pending update moves into a new spec, and the old one stays as it was); the old row keeps its status and link.
- **No row** → ask "Track this feature on the scope?" (header: "Scope"): `Yes, enroll it` · `No, keep it in the spec only`. Recommend Yes when it leaves work to build, No for a pure decision. On No, a buildable spec says in the closing message: "This spec isn't on the scope. Its build tasks live in `## Build plan`; run `/scope` later to enroll it." No scope at all, or a spec that only documents what exists → don't ask.

**Then the specs**, in this order, so something valid governs at every moment:
1. Update or ratify: apply the accepted changes.
2. Set the new or changed spec's `**Status**:` per the table in `SKILL.md`. A reopened feature's updated spec → `In Progress`.
3. Supersede: set the old spec to `**Status**: Superseded by [NNNN](<relative link>)`. Change nothing else in it, and keep its `verify.md`.
4. Repoint what still leads to the old spec: the row in use, other unfinished rows it governed, an umbrella manifest. Finished rows keep their link as history.

**Then the scope**, per the next section. Interrupted partway → run it again; every step checks before it writes.

## 5. Update the scope row

Edit the row in its own file (the epic file in a split) and its At a glance entry, plus the rollup in a parent index when one exists. **Bring the row to this state; do not append to it.** What is already true stays as it is, so a second run changes nothing. Never touch another feature's content, another product, or the order of rows.

The decision box is the one whose label ends in `(spec)` (`Design it (spec)`, `Decide the stack (spec)`). Every other box belongs to another skill.

**Decision only spec** → tick the decision box, remove `needs a decision`, link the spec, and move the status as in step 5 below. Leave the scaffold box and the audit and tooling feature exactly as they are, and add no build steps. A newly enrolled one gets the ticked decision box plus one execution box, `- [ ] Apply it: /develop <feature>`, only if there is work to do.

**No new work on a `done` or `existing` feature** → only steps 1 and 2 below.

**Buildable spec:**
1. Tick the decision box, remove `needs a decision`, and on a ratify remove the `assumed decision (spec NNNN)` note.
2. Link the spec on the pointer line, relative from the scope file: `docs/scope/scope.md` → `[0001](../specs/0001-x.md)`; `docs/scope/api/scope.md` → `[0001](../../specs/api/0001-x/index.md)`.
3. One `- [ ] Build it: /develop <feature>` box with 2 to 5 milestones under it, rolled up from the `## Build plan` by criteria or by slice, each naming the criteria it covers. The atomic tasks stay in the spec. More than about five → the feature is probably too big. When milestones exist, match them by what they cover: keep ticked ones with their evidence note, adjust or remove only unticked ones, and add only what is new.
4. The closing boxes its effective tier calls for, only those missing: `- [ ] Verify it: /check verify <feature>` (Alpha and up), `- [ ] Test it: /test <feature>` (Beta and up), `- [ ] Review it (fresh model): /check review <feature>` and `- [ ] Document it: /document <feature>` (GA). `Prototype` needs none.
5. Status `planned` → `in-progress` in both places: the At a glance cell and the heading (`### 1. <Name> · in-progress`).
6. A `## Follow-up` that is really a separate feature → a new row at the next free number, tagged `from spec NNNN`, unless a row for it exists already. One that blocks nothing → the Deferred list, same check.

**A change that touches finished work.** Ticked milestones stay ticked; changed work is a new milestone. `Build it` goes back to unticked while it has an open milestone, and a closing box only when a criterion it proved changed: keep its evidence note and add `AC-N changed <date>, run again`. Everything else stays. Never mark anything `done`, and say in the closing message which boxes you reopened.

## 6. Closing summary (plain words, no dashes)

```
Done. Here is the quick version.
What we decided: <one plain sentence>.
Why: <one plain sentence>.
What is next: <from the table>.
```

| Where things stand | Suggest |
|---|---|
| Stack decision with an open scaffold box | `/develop stack & architecture` |
| Buildable spec | `/develop <feature>` |
| Reopened, or replaced a wrong decision | Name the built work it affects, then `/develop <feature>` |
| Standard, or a standalone decision | `/audit <area>` to put the rule in `AGENTS.md`, and `/develop <change>` only if existing code has to move |
| Documents what exists | Nothing to build. The scope's next unticked box, if any |
| A material decision is still open | Say it is not ready to build and name the decision: `/architect <feature>: <decision>` |

Write the command the way your agent runs it (*Portability* in `SKILL.md`). When there is one, suggest a fresh session first: the next skill reads this spec from disk, in this agent or another, so nothing is lost and the long design chat stops costing tokens. `/architect` never runs another skill for the engineer.
