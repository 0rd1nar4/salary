# Salary Project

Lean project memory (loaded at startup). Keep under 60 lines.

## Role Split
- **Architect & Reviewer (`claude-opus-5-5`):** Plan, decompose into small steps, review `git diff` + tests. Do not write large code blocks directly.
- **Implementers (`claude-sonnet-5-5` or `gemini-4-hydrogen`):** Write code, UI, and tests via `delegate_task` (or subagents).

## Token-Saving Rules
- Search (`rg`) before reading; read only target line ranges, never whole large files.
- Workers return only: changed file paths, 3–5 line summary, and exact test/command output.
- Work **step by step**: finish and verify one small step before starting the next.
- Use `/step-build <task>` (`.claude/commands/step-build.md`) for feature work.
- Read `MEMORY.md` for project context and `PLAN.md` for the active step; update `MEMORY.md` after completed milestones.
