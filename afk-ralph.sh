#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <iterations>"
  exit 1
fi

for ((i=1; i<=$1; i++)); do
  echo "=== Iteration $i of $1 ==="

  result=$(claude --permission-mode acceptEdits -p "@PRD.md @progress.txt \
  1. Read the PRD and progress file. \
  2. Find the next incomplete task (unchecked checkbox) and implement it. \
  3. Commit your changes with a descriptive message. \
  4. Update progress.txt with what you did. \
  5. Mark the task as complete in PRD.md by changing [ ] to [x]. \
  ONLY WORK ON A SINGLE TASK. \
  If all tasks are complete, output exactly: COMPLETE")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($1). Check progress.txt for status."
