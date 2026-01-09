# Brainstorm: Ralph Calculator Experiment

**Date**: 2026-01-09
**Session**: Ralph workflow validation via incremental React calculator build

---

## Problem Statement

Validate Ralph (autonomous coding loop) workflow before applying to client projects. Need proof-of-concept with minimal risk.

## Requirements

- Build React calculator incrementally using Ralph
- Each iteration: pick task, implement, test, commit
- Batch review commits at session end
- Success = working calculator + validated workflow

## Evaluated Approaches

### Option A: Direct implementation (no Ralph)
- **Pros**: Full control, immediate feedback
- **Cons**: Doesn't validate autonomous workflow
- **Verdict**: Defeats experiment purpose

### Option B: Ralph with human-in-the-loop (ralph-once.sh)
- **Pros**: Safe, can abort anytime, learn mechanics
- **Cons**: Slower, requires attention
- **Verdict**: Good starting point

### Option C: Full AFK loop (afk-ralph.sh) with iteration cap
- **Pros**: True autonomy test, realistic client-work simulation
- **Cons**: Risk of bad commits if PRD unclear
- **Verdict**: Use after validating with Option B

## Final Recommended Solution

**Phased approach**:
1. Create granular PRD via `/plan` - tasks must be atomic
2. Start with ralph-once.sh (3-5 iterations) to validate mechanics
3. If stable, switch to afk-ralph.sh with 10-iteration cap
4. Batch review all commits at end

**Calculator scope for PRD**:
- Basic operations (+, -, *, /)
- Clear/reset functionality
- Display component
- Button grid component
- Keyboard support (stretch goal)
- Test coverage (required per iteration)

## Implementation Considerations

### PRD Structure (critical for Ralph success)
```markdown
## Tasks (each must be single-commit sized)
- [ ] Initialize React project with Vite
- [ ] Create Calculator component shell
- [ ] Add display component
- [ ] Add button grid component
- [ ] Implement digit input
- [ ] Implement addition operation
- [ ] Implement subtraction operation
- [ ] Implement multiplication operation
- [ ] Implement division operation
- [ ] Add clear/reset button
- [ ] Add tests for each operation
```

### Script modifications for your workflow
- Add `npm test` to iteration prompt
- Use `--permission-mode acceptEdits` (already in docs)
- Cap iterations at 15 max
- Run inside Docker sandbox

### Risks
| Risk | Mitigation |
|------|------------|
| PRD too vague | Make tasks atomic, one feature each |
| Infinite loop | Hard cap on iterations |
| Bad commits | Git branch, review before merge |
| API cost spike | Cap + monitoring |

## Success Metrics

- Calculator performs all 4 operations correctly
- Each commit is atomic and reviewable
- Tests pass at each iteration
- Total iterations < 15
- No manual intervention required (after setup)

## Next Steps

1. Run `/plan` to create detailed calculator PRD
2. Create ralph-once.sh and afk-ralph.sh scripts
3. Initialize React project structure
4. Execute Ralph loop
5. Review and document learnings

## Dependencies

- Docker Desktop 4.50+ (ready)
- Claude Code authenticated (assumed ready)
- Git repo initialized (this directory)

---

## Unresolved Questions

1. Should we use Vite or Create React App for React init?
2. Include TypeScript or keep vanilla JS for simplicity?
3. Add Vitest/Jest for testing in PRD?
