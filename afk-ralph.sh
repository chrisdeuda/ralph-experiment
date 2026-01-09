#!/bin/bash
# Run multiple Ralph task iterations (automated mode)
# Usage: ./afk-ralph.sh <iterations> [model]
# Models: haiku, sonnet, opus, auto (default - per-task detection)
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

if [ -z "$1" ]; then
  echo "Usage: $0 <iterations> [model]"
  echo "Models: haiku, sonnet, opus, auto (default)"
  exit 1
fi

ITERATIONS=$1
MODEL_OVERRIDE="${2:-auto}"

# Notification helper (visual banner + audio)
notify() {
  local title="$1"
  local msg="$2"
  local sound="${3:-Glass}"
  terminal-notifier -title "$title" -message "$msg" -sound "$sound" 2>/dev/null || true
  say "$msg" 2>/dev/null || true
}

echo "=== Ralph AFK Mode ==="
echo "Iterations: $ITERATIONS"
echo "Model: $MODEL_OVERRIDE"
echo "======================"

for ((i=1; i<=$ITERATIONS; i++)); do
  # Re-source to get fresh task detection each iteration
  source "$SCRIPT_DIR/ralph-workflow.sh"

  if [ "$MODEL_OVERRIDE" = "auto" ]; then
    MODEL="$RALPH_MODEL"
  else
    MODEL="$MODEL_OVERRIDE"
  fi

  echo ""
  echo "=== Iteration $i of $ITERATIONS ==="
  echo "Task: $NEXT_TASK"
  echo "Model: $MODEL"
  echo "=================================="

  result=$(claude --model "$MODEL" --dangerously-skip-permissions -p "$RALPH_WORKFLOW $RALPH_COMPLETE_MSG")

  echo "$result"

  if [[ "$result" == *"COMPLETE"* ]]; then
    echo ""
    echo "PRD complete after $i iterations."
    notify "Ralph AFK Complete" "All tasks completed!"
    exit 0
  fi
done

echo ""
echo "Reached iteration limit ($ITERATIONS). Check progress.md for status."
notify "Ralph AFK Done" "Iteration limit reached" "Ping"
