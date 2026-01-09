#!/bin/bash

claude --dangerously-skip-permissions "@PRD.md @progress.md \
1. Read the PRD and progress.md file. \
2. Find the next incomplete task (unchecked checkbox). \
3. BEFORE starting, append to progress.md using this EXACT format: \
   --- \
   ## Task N: [task description] \
   **Status:** In Progress | **Time:** [YYYY-MM-DD HH:MM] \
   ### Plan \
   - [step 1] \
   - [step 2] \
4. Implement the task. As you work, add to the ### Actions section: \
   ### Actions \
   - [action taken] \
   - [file created/modified] \
5. Run linting: npm run lint -- --fix (if available) or fix any lint errors manually. \
6. When done, update progress.md: \
   - Change Status to: **Status:** Completed \
   - Add ### Result section with what was achieved \
7. Mark the task as complete in PRD.md by changing [ ] to [x]. \
8. Commit all changes with a descriptive message. \
ONLY DO ONE TASK AT A TIME."
