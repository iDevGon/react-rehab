# Mission 01: Filterable List

![Target screen](../../../apps/web/public/mission-previews/en/filterable-list.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Make a trip inventory searchable by name and category. The starter has three items and inactive filter controls.

**Target file:** `apps/web/src/missions/filterable-list/Exercise.tsx`

## Required behavior

- Filter items by name, ignoring case.
- Filter by the selected category; All categories removes that restriction.
- Apply both filters together.
- Show ‘No items match’ only when there are no matches.
- Do not mutate the original inventory.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Search items`
- `Category`
- `No items match`

Category option values: `all`, `clothing`, `gear`, `stationery`.

## Verify manually

1. Searching with mixed case gives the same results.
2. Combining mug with clothing shows no matches.
3. Clearing the query and category restores all three items.

## Constraints

- Do not hardcode results or hide unmatched items only with CSS. A custom hook is not required.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/filterable-list/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 1 en`.
