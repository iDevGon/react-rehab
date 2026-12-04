# Mission 10: Concurrent Rendering

[Common requirements](./common-requirements.md)

## Purpose

Keep search input and category controls responsive while rendering a large list.

## Target file

`apps/web/src/missions/concurrent-rendering/Exercise.tsx`

## Starter behavior

The starter deliberately renders 1,200 costly rows synchronously. Keep the simulated row workload and result data unchanged. Show Ready when neither a transition nor deferred search is pending, and distinguish a stale search from a pending category transition. Automated tests check hook usage and final results; verify responsiveness, memoization and intermediate feedback manually.

## Requirements

- Keep controlled search input urgent; use useDeferredValue for the slow results.
- Use useTransition for category changes; expose pending and stale feedback without disabling controls.
- Separate and memoize the expensive results component; keep results correct after updates settle.

## Manual verification

- Type quickly while the large result list is rendering; observe responsive input and stale feedback.
- Switch categories rapidly; verify pending feedback and final results.

## Retrospective

- How do deferred values and transitions differ from debounce?
- Why must the slow work be isolated from urgent renders?

## Test

```bash
pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.test.tsx
```
