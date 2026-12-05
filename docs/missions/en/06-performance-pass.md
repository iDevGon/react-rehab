# Mission 06: Performance Pass

![Target screen](../../../apps/web/public/mission-previews/en/performance-pass.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Preserve project filtering while eliminating expensive recalculations on density toggles. Use the visible calculation counter to compare.

**Target file:** `apps/web/src/missions/performance-pass/Exercise.tsx`

## Required behavior

- Preserve project name filtering.
- Recalculate when the filter text changes.
- Avoid repeating expensive filtering when unrelated state, such as density, changes.
- Keep the visible counter tied to real calculations.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Filter projects`
- `Toggle density`
- `Calculation runs`

## Verify manually

1. Search deck: Deck Builder appears.
2. Toggle density repeatedly: the calculation counter stays unchanged.
3. Change the query: results and calculation count update.

## Constraints

- Do not fake or remove the counter. Do not memoize every value indiscriminately.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/performance-pass/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 6 en`.
