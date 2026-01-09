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
- [x] Add unit testing with Vitest
- [x] Add Playwright e2e testing
- [ ] Complete calculator implementation via Ralph (11/15 tasks done)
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

### 12:42 - Tasks 4-7 Completed via Ralph
- Vitest + RTL setup (2 tests)
- Button component (3 tests)
- ButtonGrid component (4 tests)
- Digit input working (6 tests)

### 12:58 - iPhone Calculator Layout
- Restructured to 5x4 grid matching iPhone
- Circular buttons, dark theme, orange operators
- Gray utility buttons (AC, +/-, %)
- 0 spans 2 columns

### 13:13 - Playwright E2E Testing Added
- Installed Playwright with Chromium
- 3 e2e tests (2 pass, 1 skipped pending operations)
- Refactored scripts to shared ralph-workflow.sh
- **Learning:** Playwright tests are free vs Chrome MCP costs tokens

### 13:20 - AFK Ralph Test (2 iterations)
- Successfully ran `./afk-ralph.sh 2`
- Implemented all operations (+, -, ×, ÷)
- Equals button verified
- Calculator now functional: 2+3=5 works!
- 23 unit tests + 3 e2e tests passing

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

### E2E Testing Cost Comparison
| Method | Cost | Best For |
|--------|------|----------|
| Claude + Chrome MCP | ~$0.01-0.05/screenshot | Ad-hoc exploration |
| Playwright tests | **Free** (local) | Repeated CI/CD verification |

**Recommendation:** Use Playwright for routine UI verification in Ralph workflow.

### Script Modularization
- Extract shared workflow to `ralph-workflow.sh`
- Both `ralph-once.sh` and `afk-ralph.sh` source it
- Single source of truth for instructions

---

## Future Experiments

### Model Mixing Options

| Option | Command | Cost | Notes |
|--------|---------|------|-------|
| Claude Haiku | `claude --model haiku` | $0.25/1M | Built-in, simple |
| Claude Sonnet | `claude --model sonnet` | $3/1M | Default for implementation |
| Claude Opus | `claude --model opus` | $15/1M | Complex tasks only |
| **Gemini via ccs** | `ccs glm -p ""` | TBD | External CLI, potentially cheaper |
| OpenAI via ccs | `ccs gpt -p ""` | TBD | Alternative external model |

### Experiment Ideas

1. **Hybrid Ralph** - Use `ccs glm` for simple tasks, Claude for complex
2. **Two-phase execution** - Gemini plans, Claude executes
3. **Parallel validation** - Run cheap model first, verify with Claude if uncertain
4. **Model benchmarking** - Same task on different models, compare quality/cost

### External Model Integration (Future)

```bash
# Potential ralph-workflow.sh extension
if [ "$MODEL_PROVIDER" = "gemini" ]; then
  ccs glm -p "$RALPH_WORKFLOW"
elif [ "$MODEL_PROVIDER" = "claude" ]; then
  claude --model "$MODEL" -p "$RALPH_WORKFLOW"
fi
```

**Note:** Requires testing if external models handle Ralph's append-only logging format correctly.
