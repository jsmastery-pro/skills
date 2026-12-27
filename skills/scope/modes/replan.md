# Scope Mode: replan

## Replan (the living rhythm, run after a feature or phase ships)

The default cadence, not rare: run each time a feature or phase lands, keeping the scope matching reality and queueing the next slice. Reconciles in place, never spawns a new file; coarse and surgical (reconcile cells, append rows, don't rewrite the file).

1. Read the entire Step 0 scope (single file or `index.md` + epics). Keep its layout. Follow code pointers to check changes since last run against linked specs across all affected workspaces.
2. Tick only confirmed work. Keep valid status changes by `/develop`, `/check`, `/test` and `/sync`. Code alone proves neither verification nor test success; the box's evidence note does. Note missing, or its code changed since (git history) → keep earlier ticks, tick nothing new, list what is unverified. Never rerun migrations or other state changes to find out. Implementation complete but `done` unconfirmed → report remaining steps and ask the engineer. Retain `assumed decision (spec NNNN)` until ratified.
2a. Show decision debt (count + features) in readout and report until resolved. Never block `done`. Route each decision to `/architect <feature>`.
   - Governing spec is `Assumed` → "awaiting ratification (spec NNNN)".
   - `in-progress` or `done` with `needs a decision` and no governing spec → "implementation started without a required spec".
   - Spec and scope disagree → flag for reconciliation, never report the spec as missing.
3. Enroll needs surfaced during the build: read shipped features' spec `## Consequences` and `## Follow-up` sections; a follow-up (e.g. "add rate limiting") not yet a scope row becomes a new `planned` row with intent, tier, `Needs spec?`; the scope grows from real build feedback.
4. Reprioritize / reorder: sequence `Order` again, adjust `Phasing` for work not yet built; foundations stay first; work dropped from scope → `dropped`. If the project's risk profile has clearly shifted (e.g. payments or auth were added), recommend the `**Workflow:**` default again via the plan Step 5b panel; otherwise leave it.
5. List `in-progress` work. Recommend resuming it by default. Flag blocked dependencies. Queue the lowest `Order` `planned` rows with prerequisites met. Identify independent work safe to run in parallel. Show each feature's first unchecked box as its next action (e.g. `/audit`, `/architect`, `/develop`, `/check verify`, `/test`). An `in-progress` feature with no boxes (older scopes) → first add its entry box per Brownfield enrollment in `scope-template.md`.
6. Report via the completion block (mode: replan): marked done, enrolled from spec follow-up items, reordered/dropped, next step.
