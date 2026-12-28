# Audit Mode: whole-repo scan (Phase 2: root + judged nested)

Trigger: no root `AGENTS.md` and at least one `established` workspace. No questions about established code: document what is there.

Follow the WHOLE-REPO section in `agent-prompt.md`. The scan is the expensive part: for a large repo offload the reading to a `scout` asking for stack, commands, workspaces, conventions and gotchas, then write from its map; a small repo, read directly. Once the stack is known run the Tool skills sweep (`modes/tool-skills.md`) before writing.

A `new` workspace in the same repo: ask its questions per `modes/greenfield.md` before writing its file.
