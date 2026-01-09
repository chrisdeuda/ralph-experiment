#!/bin/bash

claude --dangerously-skip-permissions "@PRD.md @progress.txt \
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
ONLY DO ONE TASK AT A TIME."
