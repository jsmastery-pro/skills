# Scope Mode: add

## Add (enroll one ad hoc feature, lightweight)

Inferred when a scope exists and the argument names a single feature: `/scope <a feature>` enrolls one coarse row without planning again, for a feature invented partway through. No `add` subcommand to type.

1. Check the full selected scope, including every epic and status. Extend matching planned rows in place. Preserve other statuses and skipped work. Never duplicate or silently revive a dropped row.
2. Ask only what's needed (a short panel if intent/tier is ambiguous, else infer): intent, workflow tier (only if it differs from the project default, else inherit), placement (`Order` / `Phasing`).
3. Offer the per feature Approach: top option `(recommended) inherit the project default`, plus the named approaches (Tracer Bullet · Skateboard · Facade (prototype grade) · Journey); tag beside the heading only if it differs from the header default.
4. Apply the `SKILL.md` invent test. An open or uncertain decision means `Needs spec: yes` and `/architect <feature>` next.
5. Only for a new feature, append: an At a glance row (next free `#`, status `planned`) + a feature section under its phase with intent, a `Done when:` line, initial boxes per `SKILL.md` (no build task breakdown, derived from the spec later). Epic split: add to the right epic file, bump that epic's rollup in `index.md`.
6. Report briefly (mode: add): the row, tier (inherited or overridden), approach (inherited or overridden), Needs spec, next command.
