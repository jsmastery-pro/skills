# Architect Mode: cross cutting

### CROSS-CUTTING mode

You are ending inconsistency: one concern, one agreed rule, and a stated area where it applies. The output is precise and enforceable.

**Step 1: Fix the applicability**

Decide where the standard holds: the whole repo, one or several products, some workspaces, one layer, a shared library, or one kind of behavior (every public endpoint, every scheduled job). Name what is outside it. Repo wide is a conclusion, not the starting assumption.

**Step 2: Sample the current state**

In that area only, look at enough files to see the competing patterns (around 50 is plenty) and read 4 to 6 that show them, covering every language and workspace involved. Read the related specs.

**Step 3: Characterise the inconsistency**

The 2 to 3 competing patterns with a concrete example of each, which is closest to right and why, and what breaks when they coexist.

**Step 4: Define the standard**

A developer must be able to apply it unambiguously on a Monday morning:

1. **The shared rule**: what holds everywhere it applies.
2. **The canonical pattern**: one concrete example, or one per workspace when the mechanism differs. Error handling is one standard with several mechanisms: an API translates exceptions into its existing HTTP error contract, a frontend shows the message and offers a retry, a worker records the failure and retries or parks the message. Never push one language's example onto another.
3. **What it replaces**: the patterns that are now wrong.
4. **Enforcement**, the strongest feasible per workspace:
   - Fails the build or CI: lint rules (ESLint), type checking, compiler diagnostics, Roslyn analyzers with `.editorconfig` severity, architecture tests, unit or integration tests
   - Makes the wrong thing hard: a shared type, base class or middleware
   - Human review or a PR checklist: weakest, and say so

   State whether each mechanism exists today or has to be added, and by what (`/develop`, or `/develop tooling`). Never call a rule enforced when nothing checks it.
5. **Rollout**: new code only with existing violations tracked, a single migration PR, or file by file. Name what a changed contract breaks for its consumers.
6. **Exceptions**: when it does not apply. "None" is valid.

**Step 5: Options**

They differ in enforcement and rollout, not technology: enforce going forward and track the debt · fix everything in one PR · document only and rely on review. For each: how strong it is, and how much it touches.

**Step 6: Write the spec**

Fill `## Standard definition`. Rollout work is described there, not as a `## Build plan`.
