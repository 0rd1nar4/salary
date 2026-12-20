# Project Workflow Rules

## Model Roles (T3 Code)
- **Architect & Reviewer (`claude-opus-5-5`):** Planning, architecture decisions, step breakdown, and final review (`git diff` + tests). Avoid writing large implementation code directly.
- **Implementers (`claude-sonnet-5-5` or `gemini-4-hydrogen`):** Code implementation, UI, refactoring, tests, and file edits via `delegate_task` (use `isolation: "worktree"` for parallel tasks).
- **Small fixes (< 15 lines):** Apply directly without spawning extra delegates.

## Token-Saving & Step-by-Step Contract
1. **Locate before reading:** Use `rg` / targeted search first, then read only needed line ranges.
2. **One step at a time:** Break work into small verifiable steps. Complete and verify Step N before starting Step N+1.
3. **Compact handoffs:** Delegates return only modified file paths, concise summary, and exact test/check results — never paste full files back to Opus.
4. **Fail-closed:** If tests or checks fail, fix the current step before moving on.
