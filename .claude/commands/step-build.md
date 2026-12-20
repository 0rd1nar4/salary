---
name: step-build
description: Execute a coding task step by step while saving tokens (Opus plans & reviews, Sonnet/Hydrogen implements)
argument-hint: "[task description]"
---

# Step-Build Orchestrator

Execute the requested task: `$ARGUMENTS`

## Execution Contract (non-negotiable)
- **Opus** acts as Architect & Reviewer only. Do NOT write large implementation code directly.
- **Implementer** (`claude-sonnet-5-5` or `gemini-4-hydrogen`) executes one atomic step at a time.
- **Token-saving rule:** Never dump full files in summaries. Locate with `rg` first, read minimal line ranges, and pass only exact file paths, constraints, and acceptance criteria to each worker.

## Workflow

### Step 1: Minimal Recon & Plan
1. Do a fast targeted search (no whole-repo reads) to identify only the files touched by `$ARGUMENTS`.
2. Split `$ARGUMENTS` into 2–5 small, verifiable steps. Each step must list:
   - Target files
   - Exact change
   - Verification command (test/lint/build)
3. Keep the plan concise (max 10–15 lines).

### Step 2: Execute Step-by-Step Loop
For each step in the plan:
1. Delegate the **single step** to `implementer` (in T3 Code: `delegate_task` with `claude-sonnet-5-5` or `gemini-4-hydrogen`, using `isolation: "worktree"` only if parallel).
2. Require the worker to return ONLY:
   - Changed file paths
   - 3–5 bullet summary of changes
   - Exact command + output of the verification check
3. **Fail-closed guardrail:** If the check fails or output is incomplete, send a targeted fix to the same worker. Do NOT move to the next step until the current step passes.

### Step 3: Final Review (Opus)
1. Inspect `git diff --stat` and targeted `git diff` of changed lines.
2. Verify all acceptance criteria and edge cases. Fix tiny issues (< 15 lines) directly; otherwise delegate one final fix pass.
3. Report concise final status to the user with clickable file paths and actual check results.
