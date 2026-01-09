#!/bin/bash
# Run multiple Ralph task iterations (automated mode)
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/ralph-workflow.sh"

if [ -z "$1" ]; then
  echo "Usage: $0 <iterations>"
  exit 1
fi

for ((i=1; i<=$1; i++)); do
  echo "=== Iteration $i of $1 ==="

  result=$(claude --dangerously-skip-permissions -p "$RALPH_WORKFLOW $RALPH_COMPLETE_MSG")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo "PRD complete after $i iterations."
    exit 0
  fi
done

echo "Reached iteration limit ($1). Check progress.md for status."
