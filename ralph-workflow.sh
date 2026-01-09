#!/bin/bash
# Shared workflow prompt for Ralph automation scripts
# Used by: ralph-once.sh, afk-ralph.sh

# Model selection based on task keywords
detect_model() {
  local task="$1"

  # Simple tasks → Haiku (cheapest)
  if echo "$task" | grep -qiE "lint|test|fix|style|docs|mark|clean|format|reset|clear"; then
    echo "haiku"
  # Complex tasks → Opus (most capable)
  elif echo "$task" | grep -qiE "debug|architect|refactor.*complex|multi-file|restructure"; then
    echo "opus"
  # Default medium tasks → Sonnet
  else
    echo "sonnet"
  fi
}

# Get next incomplete task from PRD
get_next_task() {
  grep -m1 "^\- \[ \]" PRD.md 2>/dev/null | sed 's/- \[ \] //' || echo ""
}

# Export for scripts
NEXT_TASK=$(get_next_task)
RALPH_MODEL=$(detect_model "$NEXT_TASK")
export NEXT_TASK RALPH_MODEL

# Main workflow prompt
RALPH_WORKFLOW='@PRD.md @progress.md \
1. Read the PRD and progress.md file. \
2. Find the next incomplete task (unchecked checkbox). \
3. BEFORE starting, append to progress.md using this EXACT format: \
   --- \
   ## Task N: [task description] \
   **Status:** In Progress | **Time:** [YYYY-MM-DD HH:MM] | **Model:** '"$RALPH_MODEL"' \
   ### Plan \
   - [step 1] \
   - [step 2] \
4. Implement the task AND write tests to verify the acceptance criteria (AC). \
5. IMPORTANT - Append-only logging: As you work, APPEND to progress.md (never update/overwrite previous entries): \
   ### Actions \
   - [HH:MM] [action taken] \
   - [HH:MM] [file created/modified] \
   If something fails or you need to retry: \
   - [HH:MM] ERROR: [what failed] \
   - [HH:MM] RETRY: [what you are trying instead] \
   - [HH:MM] INVESTIGATING: [what you are looking into] \
   This creates a thought trail showing your problem-solving process. \
6. Run linting: npm run lint -- --fix \
7. Run unit tests: npm test (must pass before completing) \
   If tests fail, append: \
   - [HH:MM] TEST FAILED: [which test, why] \
   - [HH:MM] FIX ATTEMPT: [what you are changing] \
8. [DISABLED - cost optimization] e2e tests temporarily disabled. \
   To re-enable: npm run test:e2e \
9. When done, append to progress.md (do not modify earlier entries): \
   ### Result \
   **Status:** Completed | **Completed:** [HH:MM] \
   [what was achieved] \
   ### Tests \
   - [test file]: [N] tests (PASS/FAIL) \
10. Mark the task as complete in PRD.md by changing [ ] to [x]. \
11. Commit all changes with a descriptive message. \
ONLY WORK ON A SINGLE TASK.'

# Completion message for loop detection (unique signal to avoid false matches)
RALPH_COMPLETE_MSG='If all tasks in PRD are complete (no unchecked boxes remain), output exactly: ALL_TASKS_DONE'
