# Architect Mode: enhancement

### ENHANCEMENT mode

You are improving or replacing something that runs. Read the existing code first.

**Step 1: Read the existing system**

Read the code directly related to the change, its tests, its callers and consumers, the related specs in full, and how it is deployed.

**Step 2: Diagnose honestly**

How the current solution actually works (not how it was intended to), the root cause of the failure or gap, and the constraints it imposes: data format, contracts, other consumers, team knowledge, migration risk.

**Step 3: Identify options with migration reality**

Always evaluate:
1. **Fix in place**: often underrated; sometimes the right answer.
2. **Replace incrementally** (strangler): the new beside the old, traffic moved over in steps, the old retired.
3. **Replace directly**: when the scope is small and low risk, or the two cannot run side by side and a maintenance window is acceptable.

**Expert opinions to apply for enhancement:**

- **Measure before you optimise.** "It feels slow" is not a design input; "p99 is 4s, profiling shows 80% in the payment provider call" is. No measurement → the first task is to get one.
- **Incremental replacement is the usual answer for a live system.** Big bang rewrites ship late and break things that worked.
- **Caching is a liability as well as an asset.** What gets cached, what invalidates it, what happens when it is stale? All three answered, or it is not ready to recommend.
- **Keep what works.** Name the behavior that must not change, and give it a criterion.

**Step 4: Plan the move (only when it is not trivial)**

Not trivial: more than one deployment, live data transformed, consumers you do not release together, a coordination window, or no clean revert. Choose the technique from the facts: database engine and size, allowed downtime, versions running side by side, external consumers, and who may change the database and through which pipeline.

- **Find the owner and tool first.** EF Core migrations, SQL scripts, a DBA team, a release pipeline (Azure DevOps, GitHub Actions), migrations applied at startup: keep the existing practice. Never assume the application team can change production, or that `/develop` may run it.
- **Separate what moves separately**: schema, application, backfill, API or event contract, cleanup. Give the order and what each step needs from the one before.
- **Expand and contract** (add nullable → write both → backfill → enforce → remove) when old and new code run at once. Never add a required column without a default to a table that live code writes to. With downtime allowed, or a small table, one step may be simpler. Check what a constraint or index change locks on this engine at this size.
- **Feature flag or gradual rollout** when the blast radius deserves it and something exists to run it; its removal is a task.
- **Contracts**: external consumers get a version or an overlap period, and an end date.
- **Rollback, honestly.** Say from which step it is impossible (a dropped column, a lossy transform, data written in the new shape) and how to recover forward: a tested backup, a kept copy, a repair script.
- **Prove it**: the count, checksum or comparison that allows the next phase.

**Step 5: Write the spec**

A buildable spec: `## Requirements`, `## Feature design` for what changes, `## Build plan`, and `## Migration plan` only when Step 4 applied.
