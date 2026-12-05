# Mission 09: Animation Frame

![Target screen](../../../apps/web/public/mission-previews/en/animation-frame.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Improve the starter that updates coordinates on every pointer move. Coalesce multiple movements into a single frame.

**Target file:** `apps/web/src/missions/animation-frame/Exercise.tsx`

## Required behavior

- Track relative coordinates from the starting point only while dragging.
- Commit the latest coordinates at most once per animation frame using requestAnimationFrame.
- Keep the final drag position on release, even before a scheduled frame runs.
- Discard uncommitted movement on pointer cancel; cancel scheduled frames on cancellation or unmount.
- Keep the actual update count.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Drag surface`
- `Position`
- `Update count`

## Verify manually

1. Drag rapidly: at most one update per frame, using the latest coordinates.
2. Release before a frame fires: the final position is preserved.
3. Cancel discards pending movement; subsequent pointer moves after release do not change position.

## Constraints

- Preserve coordinates relative to the initial grab and count actual updates.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 9 en`.
