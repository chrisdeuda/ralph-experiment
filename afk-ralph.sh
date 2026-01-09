#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <iterations>"
  exit 1
fi

for ((i=1; i<=$1; i++)); do
  echo "=== Iteration $i of $1 ==="

  result=$(claude --dangerously-skip-permissions -p "@PRD.md @progress.md \
  1. Read the PRD and progress.md file. \
  2. Find the next incomplete task (unchecked checkbox). \
  3. BEFORE starting, append to progress.md using this EXACT format: \
     --- \
     ## Task N: [task description] \
     **Status:** In Progress | **Time:** [YYYY-MM-DD HH:MM] \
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
     - [HH:MM] RETRY: [what you're trying instead] \
     - [HH:MM] INVESTIGATING: [what you're looking into] \
     This creates a thought trail showing your problem-solving process. \
  6. Run linting: npm run lint -- --fix \
  7. Run unit tests: npm test (must pass before completing) \
     If tests fail, append: \
     - [HH:MM] TEST FAILED: [which test, why] \
     - [HH:MM] FIX ATTEMPT: [what you're changing] \
  8. Run e2e tests if available: npm run test:e2e (skip if script doesn't exist yet) \
     If e2e tests fail, debug and fix before completing. \
  9. When done, append to progress.md (don't modify earlier entries): \
     ### Result \
     **Status:** Completed | **Completed:** [HH:MM] \
     [what was achieved] \
     ### Tests \
     - [test file]: [N] tests (PASS/FAIL) \
  10. Mark the task as complete in PRD.md by changing [ ] to [x]. \
  11. Commit all changes with a descriptive message. \
  ONLY WORK ON A SINGLE TASK. \
  If all tasks are complete, output exactly: COMPLETE")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($1). Check progress.md for status."
