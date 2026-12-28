# Audit Mode: gap-fill (Phase 4: root AGENTS.md already exists)

Trigger: no area argument and root `AGENTS.md` exists (including right after a legacy migration). Compare the docs with the codebase and propose what is missing, conservatively.

1. List every nested `AGENTS.md`, skipping generated output. Scan directly, or through a `scout` for a large repo.
2. A `new` workspace whose standards are not recorded (a framework generated `AGENTS.md` that holds only its own notes does not count as recorded) → ask its questions per `modes/greenfield.md`.
3. Follow the GAP-FILL section in `agent-prompt.md`. Everything found goes into the one proposal (`Who approves a write` in `SKILL.md`): new nested docs (a `new` workspace's too), their root pointers, root gaps, additions to nested docs. Write nothing before the answer.
4. Contradictions stay out of the proposal. Relay each as "`<doc>` says *X*, but `<file>` shows *Y*" and let the engineer decide.

Do not offer the Tool skills sweep again on established workspaces.
