# Mission 10: Concurrent Rendering

![Target screen](../../../apps/web/public/mission-previews/en/concurrent-rendering.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Improve search and category responsiveness while rendering 1,200 expensive rows. Final results must remain correct.

**Target file:** `apps/web/src/missions/concurrent-rendering/Exercise.tsx`

## Required behavior

- Update the input immediately and use useDeferredValue for the slow list.
- Use useTransition for category changes without blocking input.
- Distinguish stale search results from pending category changes and show Ready when both finish.
- Separate and memoize the expensive list; keep the 1,200 rows and artificial rendering cost.
- Render accurate results for the final query and category.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Design`
- `Results`
- `Render status`
- `Ready`

## Verify manually

1. Type Item 42 rapidly: the input reflects each keystroke immediately.
2. While previous results are shown, the stale state is visible.
3. Switch to Design: observe pending state and final Design Item 42 result.
4. When both updates finish, Ready appears.

## Constraints

- Preserve row rendering cost and data. Tests do not fully verify responsiveness or intermediate indicators; check them in the browser.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 10 en`.
