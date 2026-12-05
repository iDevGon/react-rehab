# Mission 07: Debounced Search

![Target screen](../../../apps/web/public/mission-previews/en/debounced-search.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Reduce the number of search API requests from the starter, which searches on every keystroke. The mock API returns an array of strings.

**Target file:** `apps/web/src/missions/debounced-search/Exercise.tsx`

## Required behavior

- Reflect input immediately.
- Call GET /api/search?q=<query> only after 300ms without typing.
- Do not request blank or whitespace-only queries; clear results.
- Cancel scheduled requests when clearing or unmounting.
- Prevent stale responses from overwriting current results; display the actual request count.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Results`
- `Request count`

## Verify manually

1. Type deck quickly: input appears immediately and one request fires after 300ms.
2. Clear the query during the wait: no request fires.
3. Change the query to route while a request is pending: older results cannot overwrite it.
4. Clearing the query keeps results empty even if an older response arrives.

## Constraints

- Preserve mock API data and count actual fetch calls.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/debounced-search/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 7 en`.
