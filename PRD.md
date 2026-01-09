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

### Priority: iPhone Layout (DO NEXT)
- [ ] Restructure to iPhone calculator layout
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

### Remaining Features
- [ ] Implement all operations (+, -, ×, ÷)
  - **AC:** 2+3=5, 5-3=2, 4×3=12, 8÷2=4
- [ ] Add equals button to calculate result
  - **AC:** Pressing = shows computed result
- [ ] Add AC (All Clear) button to reset
  - **AC:** AC resets display to '0'
- [ ] Add +/- button to toggle sign
  - **AC:** Pressing +/- toggles positive/negative
- [ ] Add % button for percentage
  - **AC:** 50% = 0.5
- [ ] Show expression above result (like iPhone: "8×2" above "16")
  - **AC:** Display shows both expression and current result

## Tech Stack

- React (Vite template)
- Vitest + React Testing Library
- Vanilla CSS (iPhone dark theme)
