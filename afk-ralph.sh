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
  5. As you work, add to the ### Actions section: \
     ### Actions \
     - [action taken] \
     - [file created/modified] \
  6. Run linting: npm run lint -- --fix \
  7. Run tests: npm test (must pass before completing) \
  8. When done, update progress.md: \
     - Change Status to: **Status:** Completed \
     - Add ### Result section with what was achieved \
     - Add ### Tests section listing tests written and pass/fail status \
  9. Mark the task as complete in PRD.md by changing [ ] to [x]. \
  10. Commit all changes with a descriptive message. \
  ONLY WORK ON A SINGLE TASK. \
  If all tasks are complete, output exactly: COMPLETE")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($1). Check progress.md for status."
