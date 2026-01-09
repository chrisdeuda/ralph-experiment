#!/bin/bash
# Run a single Ralph task iteration (interactive mode)
# Usage: ./ralph-once.sh [model]
# Models: haiku, sonnet, opus, auto (default)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
source "$SCRIPT_DIR/ralph-utils.sh"
source "$SCRIPT_DIR/ralph-workflow.sh"

# Allow model override, default to auto-detected
MODEL="${1:-$RALPH_MODEL}"

echo "=== Ralph Single Task ==="
echo "Next task: $NEXT_TASK"
echo "Model: $MODEL (auto-detected: $RALPH_MODEL)"
echo "========================="

claude --model "$MODEL" --dangerously-skip-permissions "$RALPH_WORKFLOW"

notify "Ralph Task Done" "Completed: $NEXT_TASK"
