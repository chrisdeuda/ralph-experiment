# Brainstorm: Ralph Efficiency Optimization

**Date:** 2026-01-09
**Problem:** 18% of Claude Code 20x subscription consumed on single calculator experiment

---

## Problem Statement

Current Ralph workflow consumes excessive tokens due to:
1. Opus model used for all tasks (expensive)
2. Full PRD + progress.md context every iteration
3. Sequential tool calls (lint, test, e2e, commit)
4. No task complexity detection

## Evaluated Approaches

### Option A: Task-Based Auto-Detection (SELECTED)
- **Pros:** Automatic, optimal model per task, biggest savings
- **Cons:** More complex to implement, needs testing
- **Savings:** 60-70% cost reduction

### Option B: Two-Phase Ralph
- **Pros:** Clear separation (Opus plans, Sonnet executes)
- **Cons:** Two API calls per task, more overhead
- **Savings:** 50-60% cost reduction

### Option C: Simple Flag Override
- **Pros:** Simplest, immediate, manual control
- **Cons:** Requires human decision each time
- **Savings:** Variable (depends on user discipline)

## Final Recommended Solution

**Implement Option A: Task-Based Model Selection**

### Model Selection Logic
```
Simple tasks (Haiku $0.25/1M):
  - lint, test, fix, style, docs, mark complete

Medium tasks (Sonnet $3/1M):
  - add, create, implement, update, refactor

Complex tasks (Opus $15/1M):
  - debug, architect, complex logic, multi-file changes
```

### Additional Optimizations
1. **Context trimming:** Keep only last 3 tasks in progress.md
2. **Batch operations:** Combine lint+test+commit in single call
3. **Selective e2e:** Only run when UI files change
4. **Archive completed:** Move done tasks to separate file

## Implementation Considerations

### Risks
- Haiku may struggle with complex tasks → fallback to Sonnet
- Model detection regex may misclassify → start conservative
- Different models may have different output formats → test thoroughly

### Validation
- Run 5 iterations with each model on similar tasks
- Compare output quality and token usage
- Adjust detection logic based on results

## Success Metrics

| Metric | Current | Target |
|--------|---------|--------|
| Cost per task | ~$0.50 | ~$0.15 |
| Subscription usage per project | 18% | <6% |
| Task completion rate | 100% | 100% (maintain quality) |

## Next Steps

1. Update ralph-workflow.sh with model detection
2. Add --model parameter support to scripts
3. Test with remaining 4 calculator tasks
4. Measure actual savings
5. Document learnings in session file

## Dependencies

- Claude CLI supports --model flag ✓
- Haiku/Sonnet available in subscription ✓
- No code changes needed to PRD format

---

## Unresolved Questions

1. Does Haiku handle the append-only logging format correctly?
2. What's the fallback strategy if cheaper model fails?
3. Should we log which model was used per task in progress.md?
