# Audit Mode: area scan (Phase 3)

Trigger: a path or area name was given (e.g. `/audit src/auth`).

1. The path must exist. If not, stop: tell the engineer "Path `<area>` not found. Check the path and try again.", and do nothing further.
2. Root `AGENTS.md` missing → create root first with the phase the table in `SKILL.md` gives for the repo without an argument (all `new` → Phase 1 and its questions, any `established` → Phase 2), then continue here. Only a legacy `CLAUDE.md` → handle that first.
3. The area is a `new` workspace whose standards are not recorded → ask its questions per `modes/greenfield.md`, do not scan the scaffold for conventions. Otherwise explore it: a small area directly, a large one through a `scout`.
4. Follow the AREA section in `agent-prompt.md`: create `<area>/AGENTS.md` when missing and warranted, and put its root pointer, root gaps and additions to existing files into the one proposal (`Who approves a write` in `SKILL.md`).
