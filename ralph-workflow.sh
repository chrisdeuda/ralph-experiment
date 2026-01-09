#!/bin/bash
# Shared workflow prompt for Ralph automation scripts
# Used by: ralph-once.sh, afk-ralph.sh

RALPH_WORKFLOW='@PRD.md @progress.md \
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
5. IMPORTANT - Append-only logging: As you work, APPEND to progress.md (never update/overwrite previous entries): \
   ### Actions \
   - [HH:MM] [action taken] \
   - [HH:MM] [file created/modified] \
   If something fails or you need to retry: \
   - [HH:MM] ERROR: [what failed] \
   - [HH:MM] RETRY: [what you are trying instead] \
   - [HH:MM] INVESTIGATING: [what you are looking into] \
   This creates a thought trail showing your problem-solving process. \
6. Run linting: npm run lint -- --fix \
7. Run unit tests: npm test (must pass before completing) \
   If tests fail, append: \
   - [HH:MM] TEST FAILED: [which test, why] \
   - [HH:MM] FIX ATTEMPT: [what you are changing] \
8. Run e2e tests if available: npm run test:e2e (skip if script does not exist yet) \
   If e2e tests fail, debug and fix before completing. \
9. When done, append to progress.md (do not modify earlier entries): \
   ### Result \
   **Status:** Completed | **Completed:** [HH:MM] \
   [what was achieved] \
   ### Tests \
   - [test file]: [N] tests (PASS/FAIL) \
10. Mark the task as complete in PRD.md by changing [ ] to [x]. \
11. Commit all changes with a descriptive message. \
ONLY WORK ON A SINGLE TASK.'

# Completion message for loop detection
RALPH_COMPLETE_MSG='If all tasks are complete, output exactly: COMPLETE'
