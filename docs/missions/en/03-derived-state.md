# Mission 03: Derived State

![Target screen](../../../apps/web/public/mission-previews/en/derived-state.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Calculate quantity, price and selected count from the cafe cart. The starter displays rows, inactive quantity controls and incomplete totals.

**Target file:** `apps/web/src/missions/derived-state/Exercise.tsx`

## Required behavior

- Sum quantities from the current cart rows.
- Calculate total price from unit prices and quantities.
- Display the number of checked rows.
- Update quantities and totals immediately; quantities cannot go below zero.
- Do not store derived totals as duplicate state.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Total quantity`
- `Total price`
- `Selected items`
- `Increase Coffee Beans`
- `Decrease Paper Filters`

## Verify manually

1. Initial totals are 6 and $74.00.
2. Check Coffee Beans and Paper Filters: selected count is 2.
3. Increase Coffee Beans and decrease Paper Filters once: totals are 6 and $90.00.
4. Repeated decreases cannot make quantity negative.

## Constraints

- Do not store totals as independent state or synchronize them with an effect. Do not mutate the original data.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/derived-state/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 3 en`.
