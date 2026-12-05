# Mission 05: CRUD Board

![Target screen](../../../apps/web/public/mission-previews/en/crud-board.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Build a small task board where cards can be created, selected, renamed and deleted. The starter has an input, list and editor.

**Target file:** `apps/web/src/missions/crud-board/Exercise.tsx`

## Required behavior

- Add a new selectable card from the title input and clear the input.
- Selecting a card loads its title into the editor.
- Save changes updates only the selected card.
- Delete removes only the selected card and clears selection.
- Clear selection keeps all cards and clears the editor.
- Use stable card IDs and keep draft values separate from committed cards.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Card title`
- `Add card`
- `Selected card title`
- `Save changes`
- `Delete selected`
- `Clear selection`
- `No card selected`

## Verify manually

1. Add Ship starter: the card appears and the creation input clears.
2. Select Write mission tests, rename and save: only that card changes.
3. Delete the selected card: other cards remain.
4. Select another card and clear: the list remains and the editor resets.

## Constraints

- Use stable card IDs rather than array indexes. Clear the creation input after adding.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/crud-board/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 5 en`.
