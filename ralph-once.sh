#!/bin/bash

claude --permission-mode acceptEdits "@PRD.md @progress.txt \
1. Read the PRD and progress file. \
2. Find the next incomplete task (unchecked checkbox) and implement it. \
3. Commit your changes with a descriptive message. \
4. Update progress.txt with what you did. \
5. Mark the task as complete in PRD.md by changing [ ] to [x]. \
ONLY DO ONE TASK AT A TIME."
