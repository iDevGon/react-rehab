# Mission 08: Throttled Scroll

![Target screen](../../../apps/web/public/mission-previews/en/throttled-scroll.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Improve a scroll progress display that currently updates on every event. Reduce updates without losing the first or final position.

**Target file:** `apps/web/src/missions/throttled-scroll/Exercise.tsx`

## Required behavior

- Update progress immediately on the first scroll event.
- Round the scroll offset divided by scrollable distance to a percentage.
- During continuous scrolling, update at least 100ms apart and commit the latest position at the end of the interval.
- Cancel pending updates on unmount and display the actual update count.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Scrollable article`
- `Scroll progress`
- `Update count`

## Verify manually

1. The first scroll immediately updates progress.
2. Multiple events within 100ms do not trigger intermediate updates.
3. The final position is reflected after scrolling stops.

## Constraints

- Preserve the progress calculation and count actual updates.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 8 en`.
