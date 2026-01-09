#!/bin/bash
# Run a single Ralph task iteration (interactive mode)

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$SCRIPT_DIR/ralph-workflow.sh"

claude --dangerously-skip-permissions "$RALPH_WORKFLOW"
