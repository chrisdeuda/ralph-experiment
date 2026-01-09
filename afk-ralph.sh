#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <iterations>"
  exit 1
fi

for ((i=1; i<=$1; i++)); do
  echo "=== Iteration $i of $1 ==="

  result=$(claude --dangerously-skip-permissions -p "@PRD.md @progress.txt \
  1. Read the PRD and progress file. \
  2. Find the next incomplete task (unchecked checkbox). \
  3. BEFORE starting, append to progress.txt: \
     --- \
     [TIMESTAMP] STARTING: [task description] \
     Plan: [brief plan of what you will do] \
  4. Implement the task. As you work, append key actions to progress.txt: \
     - [action taken] \
     - [file created/modified] \
     - [command run and result] \
  5. When done, append to progress.txt: \
     [TIMESTAMP] COMPLETED: [task description] \
     Result: [what was achieved] \
  6. Mark the task as complete in PRD.md by changing [ ] to [x]. \
  7. Commit all changes with a descriptive message. \
  ONLY WORK ON A SINGLE TASK. \
  If all tasks are complete, output exactly: COMPLETE")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($1). Check progress.txt for status."
