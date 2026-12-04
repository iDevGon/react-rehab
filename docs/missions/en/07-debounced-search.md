# Mission 07: Debounced Search

[Common requirements](./common-requirements.md)

## Purpose

Reduce search API requests while typing.

## Target file

`apps/web/src/missions/debounced-search/Exercise.tsx`

## Starter behavior

The mock endpoint is `GET /api/search?q=<query>` and returns a JSON string array. The supplied starter requests on every nonblank keystroke. Keep the request counter tied to actual fetch calls. Blank means an empty or whitespace-only query. The results list must be empty after clearing, even if an earlier response arrives later.

## Requirements

- Update the input immediately; request only after 300 ms of inactivity.
- Do not request blank queries; clear results and cancel scheduled work on clear or unmount.
- Render only results matching the latest query; keep the request counter accurate.

## Manual verification

- Type several letters quickly and check that only one request is sent.
- Clear the input before the delay and verify no request occurs.
- Change the query while a request is pending and check that old results never replace new ones.

## Retrospective

- How does debounce differ from throttle?
- How do cleanup and stale responses affect correctness?

## Test

```bash
pnpm --filter @react-rehab/web test src/missions/debounced-search/Exercise.test.tsx
```
