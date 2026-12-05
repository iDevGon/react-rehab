# Mission 04: API Error Handling

![Target screen](../../../apps/web/public/mission-previews/en/api-error-handling.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Build a profile loader with loading, success, failure and retry states. The starter provides a request helper, buttons and a failure toggle.

**Target file:** `apps/web/src/missions/api-error-handling/Exercise.tsx`

## Required behavior

- Load profile calls GET /api/profile.
- The failure toggle requests GET /api/profile?fail=true.
- Show a loading status while the request is pending.
- Render the response name, email and project on success.
- Render an accessible alert on failure.
- Retry uses the same request flow; clear stale errors when starting and replace them with data on success.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Load profile`
- `Make next request fail`
- `Loading profile`
- `Could not load profile`
- `Retry`

### Mock API

`GET /api/profile` — 200

```json
{ "id": "profile_ada", "name": "Ada Lovelace", "email": "ada@example.com", "project": "analytical-engine" }
```

`GET /api/profile?fail=true` — 500

```json
{ "error": { "code": "PROFILE_UNAVAILABLE", "message": "Could not load profile" } }
```

## Verify manually

1. Load the profile: loading appears before Ada Lovelace's data.
2. Enable the failure toggle and load: an error appears.
3. Disable failure and retry: the old error clears immediately, then data appears.

## Constraints

- Use only the supplied MSW API. Do not show success data and an error simultaneously.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/api-error-handling/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 4 en`.
