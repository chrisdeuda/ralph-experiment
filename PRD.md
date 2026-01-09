# PRD: Simple React Calculator (iPhone Style)

A React calculator matching iPhone calculator design and layout.

## Reference Layout (iPhone Calculator)
```
┌─────────────────────────────┐
│                    8×2      │  ← expression
│                      16     │  ← result
├──────┬──────┬──────┬───────┤
│  AC  │  +/- │   %  │   ÷   │  ← gray, gray, gray, orange
├──────┼──────┼──────┼───────┤
│   7  │   8  │   9  │   ×   │
├──────┼──────┼──────┼───────┤
│   4  │   5  │   6  │   -   │
├──────┼──────┼──────┼───────┤
│   1  │   2  │   3  │   +   │
├──────┴──────┼──────┼───────┤
│      0      │   .  │   =   │  ← 0 spans 2 columns
└─────────────┴──────┴───────┘
```

## Tasks

Each task = one commit. Complete in order. Write tests for each task.

### Completed
- [x] Initialize React project with Vite
- [x] Create Calculator component with basic structure and state
- [x] Add Display component showing current value
- [x] Set up Vitest with React Testing Library
- [x] Add Button component for reusable calculator buttons
- [x] Create ButtonGrid component with digit buttons
- [x] Implement digit input - clicking numbers updates display

### Completed (Layout)
- [x] Restructure to iPhone calculator layout
  - **AC:** 5 rows × 4 columns grid matching reference above
  - Row 1: AC, +/-, %, ÷
  - Row 2: 7, 8, 9, ×
  - Row 3: 4, 5, 6, -
  - Row 4: 1, 2, 3, +
  - Row 5: 0 (span 2), ., =
  - Circular buttons, dark theme
  - Orange operators on right column
  - Gray utility buttons (AC, +/-, %)
  - 0 button spans 2 columns

### Completed (E2E Testing)
- [x] Set up Playwright for e2e testing
  - **AC:** `npm run test:e2e` runs and passes
  - Install Playwright with Chromium only (minimal)
  - Create e2e/calculator.spec.js with basic tests:
    - Calculator renders with display showing 0
    - Clicking digits updates display
    - Basic calculation works (e.g., 2+3=5)
  - Add test:e2e script to package.json
  - Tests run against dev server (localhost:5173)

### Remaining Features
- [x] Implement all operations (+, -, ×, ÷)
  - **AC:** 2+3=5, 5-3=2, 4×3=12, 8÷2=4
- [x] Add equals button to calculate result
  - **AC:** Pressing = shows computed result
- [x] Add AC (All Clear) button to reset
  - **AC:** AC resets display to '0'
- [x] Add +/- button to toggle sign
  - **AC:** Pressing +/- toggles positive/negative
- [x] Add % button for percentage
  - **AC:** 50% = 0.5
- [x] Show expression above result (like iPhone: "8×2" above "16")
  - **AC:** Display shows both expression and current result

### Phase 2: Model-Switching Test Features

These tasks are designed to exercise all three model tiers (haiku/sonnet/opus).

#### Simple Tasks (→ Haiku)
- [ ] Fix display overflow for long numbers
  - **AC:** Numbers > 9 digits show scientific notation or truncate gracefully
- [ ] Clean up unused CSS classes
  - **AC:** Remove any orphaned styles, run lint check
- [ ] Add test coverage for edge cases
  - **AC:** Test division by zero, max number handling, rapid button clicks

#### Medium Tasks (→ Sonnet)
- [ ] Implement keyboard support
  - **AC:** 0-9, +, -, *, /, Enter(=), Escape(AC), Backspace work
- [ ] Create backspace/delete functionality
  - **AC:** New ⌫ button removes last digit, shows on display
- [ ] Add memory functions (MC, MR, M+, M-)
  - **AC:** Memory buttons work like iPhone calculator, small indicator when memory has value

#### Complex Tasks (→ Opus)
- [ ] Refactor Calculator to use useReducer for state management
  - **AC:** All existing tests pass, cleaner state logic, actions clearly defined
- [ ] Architect calculation history with undo feature
  - **AC:** Last 10 calculations stored, undo button reverts to previous state
- [ ] Debug and handle all numeric edge cases
  - **AC:** Infinity, NaN, -0, floating point errors (0.1+0.2) all handled gracefully

## Tech Stack

- React (Vite template)
- Vitest + React Testing Library (unit tests)
- Playwright (e2e tests)
- Vanilla CSS (iPhone dark theme)
