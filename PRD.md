# PRD: Simple React Calculator

A minimal React calculator with basic arithmetic operations.

## Tasks

Each task = one commit. Complete in order. Write tests for each task.

### Completed
- [x] Initialize React project with Vite
  - **AC:** Project runs with `npm run dev`
- [x] Create Calculator component with basic structure and state for display value
  - **AC:** Calculator component renders, has displayValue state initialized to '0'
- [x] Add Display component showing current value
  - **AC:** Display shows value prop, test: renders passed value

### In Progress
- [x] Set up Vitest with React Testing Library
  - **AC:** `npm test` runs, sample test passes
- [ ] Add Button component for reusable calculator buttons
  - **AC:** Button renders label, fires onClick, test: click handler called
- [ ] Create ButtonGrid component with digit buttons (0-9) and decimal point
  - **AC:** 10 digit buttons + decimal render, test: all buttons present
- [ ] Implement digit input - clicking numbers updates display
  - **AC:** Click "5" shows "5", click "3" shows "53", test: display updates on click
- [ ] Add operation buttons (+, -, *, /)
  - **AC:** 4 operation buttons render, test: buttons present and clickable
- [ ] Implement addition operation
  - **AC:** 2 + 3 = 5, test: addition returns correct result
- [ ] Implement subtraction operation
  - **AC:** 5 - 3 = 2, test: subtraction returns correct result
- [ ] Implement multiplication operation
  - **AC:** 4 * 3 = 12, test: multiplication returns correct result
- [ ] Implement division operation
  - **AC:** 8 / 2 = 4, test: division returns correct result
- [ ] Add equals button to calculate result
  - **AC:** Pressing = shows computed result, test: equals triggers calculation
- [ ] Add clear (C) button to reset calculator
  - **AC:** Clear resets display to '0', test: clear resets state
- [ ] Add basic CSS styling for calculator layout
  - **AC:** Calculator has grid layout, buttons are clickable, visually usable

## Tech Stack

- React (Vite template)
- Vitest + React Testing Library
- Vanilla CSS
