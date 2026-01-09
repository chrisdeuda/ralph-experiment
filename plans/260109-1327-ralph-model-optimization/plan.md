# Plan: Ralph Model Optimization

**Created:** 2026-01-09 13:27
**Goal:** Reduce token consumption by 60-70% via task-based model selection
**Reference:** `plans/reports/brainstorm-260109-1327-ralph-efficiency-optimization.md`

---

## Overview

Implement automatic model selection in Ralph workflow based on task complexity:
- **Haiku** ($0.25/1M): Simple tasks (lint, test, fix, docs)
- **Sonnet** ($3/1M): Medium tasks (implement, create, add)
- **Opus** ($15/1M): Complex tasks (debug, architect, multi-file)

## Files to Modify

| File | Changes |
|------|---------|
| `ralph-workflow.sh` | Add model detection logic, trim context |
| `ralph-once.sh` | Add --model override parameter |
| `afk-ralph.sh` | Add --model override parameter |
| `progress.md` | Log model used per task |

---

## Phase 1: Model Detection Logic

### Task 1.1: Add model selection function to ralph-workflow.sh

```bash
# Add to ralph-workflow.sh

# Model selection based on task keywords
detect_model() {
  local task="$1"

  # Simple tasks → Haiku
  if echo "$task" | grep -qiE "lint|test|fix|style|docs|mark|clean|format"; then
    echo "haiku"
  # Complex tasks → Opus
  elif echo "$task" | grep -qiE "debug|architect|refactor.*complex|multi-file"; then
    echo "opus"
  # Default medium tasks → Sonnet
  else
    echo "sonnet"
  fi
}

# Get next task from PRD
get_next_task() {
  grep -m1 "^\- \[ \]" PRD.md | sed 's/- \[ \] //'
}
```

### Task 1.2: Export detected model for scripts

```bash
# Add to ralph-workflow.sh
NEXT_TASK=$(get_next_task)
RALPH_MODEL=$(detect_model "$NEXT_TASK")
export RALPH_MODEL
```

---

## Phase 2: Script Updates

### Task 2.1: Update ralph-once.sh

```bash
#!/bin/bash
# Run a single Ralph task iteration (interactive mode)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/ralph-workflow.sh"

# Allow model override: ./ralph-once.sh [model]
MODEL="${1:-$RALPH_MODEL}"

echo "Using model: $MODEL"
echo "Task: $NEXT_TASK"

claude --model "$MODEL" --dangerously-skip-permissions "$RALPH_WORKFLOW"
```

### Task 2.2: Update afk-ralph.sh

```bash
#!/bin/bash
# Run multiple Ralph task iterations (automated mode)
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Usage: ./afk-ralph.sh <iterations> [model-override]
if [ -z "$1" ]; then
  echo "Usage: $0 <iterations> [model]"
  echo "Models: haiku, sonnet, opus, auto (default)"
  exit 1
fi

ITERATIONS=$1
MODEL_OVERRIDE="${2:-auto}"

for ((i=1; i<=$ITERATIONS; i++)); do
  # Re-source to get fresh task detection
  source "$SCRIPT_DIR/ralph-workflow.sh"

  if [ "$MODEL_OVERRIDE" = "auto" ]; then
    MODEL="$RALPH_MODEL"
  else
    MODEL="$MODEL_OVERRIDE"
  fi

  echo "=== Iteration $i of $ITERATIONS (model: $MODEL) ==="

  result=$(claude --model "$MODEL" --dangerously-skip-permissions -p "$RALPH_WORKFLOW $RALPH_COMPLETE_MSG")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($ITERATIONS). Check progress.md for status."
```

---

## Phase 3: Progress Logging Enhancement

### Task 3.1: Update workflow prompt to log model

Add to progress.md logging format:
```
## Task N: [task description]
**Status:** In Progress | **Time:** [YYYY-MM-DD HH:MM] | **Model:** [model]
```

Update `RALPH_WORKFLOW` to include model in status line.

---

## Phase 4: Context Trimming (Optional)

### Task 4.1: Add progress trimming script

```bash
# trim-progress.sh - Keep only last N tasks
trim_progress() {
  local keep_tasks="${1:-3}"
  # Implementation: Use awk to keep header + last N task sections
}
```

**Note:** Defer this unless context size becomes issue. Current progress.md is manageable.

---

## Implementation Order

1. [ ] **Phase 1.1** - Add detect_model function
2. [ ] **Phase 1.2** - Export RALPH_MODEL variable
3. [ ] **Phase 2.1** - Update ralph-once.sh with model support
4. [ ] **Phase 2.2** - Update afk-ralph.sh with model support
5. [ ] **Phase 3.1** - Update logging to include model used
6. [ ] **Test** - Run remaining 4 calculator tasks with auto-detection
7. [ ] **Measure** - Compare token usage before/after

---

## Testing Strategy

1. **Manual test:** `./ralph-once.sh haiku` on simple task
2. **Manual test:** `./ralph-once.sh sonnet` on implement task
3. **Auto test:** `./afk-ralph.sh 4` with auto-detection on remaining tasks
4. **Verify:** Check progress.md shows correct models used

---

## Success Criteria

- [ ] Auto-detection correctly classifies remaining 4 tasks
- [ ] Model override works: `./ralph-once.sh opus`
- [ ] Progress.md logs which model was used
- [ ] No quality degradation on task completion
- [ ] Measurable token savings (check Claude Code usage)

---

## Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Haiku fails on task | Fallback to Sonnet, log warning |
| Detection misclassifies | Start conservative (default Sonnet) |
| Different output format | Test each model before full rollout |

---

## Estimated Savings

| Task Type | Count | Current (Opus) | Optimized | Savings |
|-----------|-------|----------------|-----------|---------|
| Simple (AC, +/-) | 2 | $1.00 | $0.02 | 98% |
| Medium (%, expr) | 2 | $1.00 | $0.20 | 80% |
| **Total** | 4 | $2.00 | $0.22 | **89%** |
