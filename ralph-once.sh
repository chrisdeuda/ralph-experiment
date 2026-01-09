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
ONLY DO ONE TASK AT A TIME."
