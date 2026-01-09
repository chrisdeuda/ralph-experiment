# Session: Ralph Experiment
**Started:** 2026-01-09 12:34 (GMT+8)

## Overview
Experimenting with Ralph - an autonomous AI coding loop workflow using Claude Code. Building a React calculator incrementally to validate the technique before applying to client work.

## Goals
- [x] Set up Ralph scripts (ralph-once.sh, afk-ralph.sh)
- [x] Create PRD.md with atomic tasks
- [x] Implement progress.md with structured logging
- [x] Add linting step to workflow
- [x] Add acceptance criteria (AC) to PRD tasks
- [ ] Add unit testing with Vitest
- [ ] Complete calculator implementation via Ralph
- [ ] Validate workflow for future client use

## Progress

### 12:08 - Initial Setup
- Created brainstorm report for Ralph experiment
- Decided on React calculator as proof-of-concept
- Created PRD.md with 14 atomic tasks

### 12:12 - Ralph Scripts Created
- ralph-once.sh (human-in-the-loop mode)
- afk-ralph.sh (AFK loop with iteration cap)
- Using --dangerously-skip-permissions for automation

### 12:24 - Task 1 & 2 Completed
- Vite React project initialized
- Calculator component with displayValue state created

### 12:30 - Task 3 Completed
- Display component added
- Progress.md format improved with markdown headings

### 12:32 - Testing Workflow Added
- PRD updated with acceptance criteria per task
- Vitest setup task added
- Scripts updated to run tests

---

## Learnings (Not in Original Docs)

### Permission Modes
| Mode | Behavior | Use Case |
|------|----------|----------|
| `--permission-mode acceptEdits` | Only auto-approves file edits | Semi-automated, still prompts for shell commands |
| `--dangerously-skip-permissions` | Auto-approves everything | Full AFK automation |

**Discovery:** Original docs suggest `acceptEdits` but this still blocks on `npm` commands. Use `--dangerously-skip-permissions` for true hands-off operation.

### Progress File Improvements
- **Original:** Plain `progress.txt` with simple log entries
- **Better:** `progress.md` with markdown structure:
  - `## Task N:` headers for easy scanning
  - `### Plan` / `### Actions` / `### Result` subsections
  - `**Status:** In Progress | Completed` for quick status check
  - Can `tail -f progress.md` and read nicely in any markdown viewer

### PRD Enhancements
- **Add Acceptance Criteria (AC)** to each task - gives agent clear "done" signal
- **Group tasks** by status: `### Completed` / `### In Progress`
- **Explicit test requirements** per task helps quality

### Workflow Additions (Not in Original)
1. **Linting step:** `npm run lint -- --fix` before commit
2. **Testing step:** `npm test` must pass before marking complete
3. **Tests section in progress:** Log what tests were written

### Docker Sandbox Requirements
- Requires Docker Desktop **4.50+** (not just any Docker)
- macOS 4.24.2 does NOT have `docker sandbox` command
- Alternative: Run directly on host (less isolation, works immediately)

### Prompt Engineering Tips
- Be VERY explicit about output format (show exact template)
- "ONLY DO ONE TASK" prevents scope creep
- Include step numbers for clear sequencing
- Specify what to log and when (before/during/after)

### Gotchas
- First task (Vite init) can be slow due to npm install
- Agent may need reminding to update PRD checkbox `[ ]` → `[x]`
- Long prompts in bash scripts need careful escaping
