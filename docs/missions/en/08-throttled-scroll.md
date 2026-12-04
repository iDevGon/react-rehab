# Mission 08: Throttled Scroll

[Common requirements](./common-requirements.md)

## Purpose

Limit scroll progress updates during continuous scrolling.

## Target file

`apps/web/src/missions/throttled-scroll/Exercise.tsx`

## Starter behavior

The starter updates on every scroll event. Keep the percentage rounded to the nearest integer: scrollTop divided by the scrollable distance, multiplied by 100. The first event is leading, and the last event within a throttle window must be reflected at its trailing edge.

## Requirements

- Update progress immediately on the first scroll.
- During scrolling, commit updates at most once per 100 ms and eventually show the latest position.
- Cancel pending updates on unmount; keep the update counter accurate.

## Manual verification

- Scroll continuously and compare update count with the unoptimized starter.
- Stop scrolling and confirm the final progress is correct.

## Retrospective

- Why is debounce unsuitable for continuous progress?
- How do leading and trailing updates differ?

## Test

```bash
pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.test.tsx
```
