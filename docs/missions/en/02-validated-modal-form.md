# Mission 02: Validated Modal Form

![Target screen](../../../apps/web/public/mission-previews/en/validated-modal-form.svg)

The wireframe illustrates behavior; visual styling is up to you.

[Common requirements](./common-requirements.md)

## Goal

Build a new-contact modal for a team contact list. The starter provides only an Add contact button and an empty list.

**Target file:** `apps/web/src/missions/validated-modal-form/Exercise.tsx`

## Required behavior

- Open an accessible ‘New contact’ dialog from Add contact. Give every input an accessible label.
- Use text inputs for name/email, a role select (Designer, Engineer, PM), date input and invitation checkbox.
- Trim the name and email; require at least two name characters, a valid email and no duplicates.
- Require a role, a start date today or later, and invitation consent.
- Keep invalid submissions open with field errors; clear only the error of a field that becomes valid.
- Store valid contacts in React state, close and reset the form, and list name, email, role and start date.
- Cancel or Escape closes without saving. Do not send email or persist to a server.

## UI labels and test contract

Use the English labels below so the tests can find controls and messages. Preserve fixture data and option values.

- `Add contact`
- `New contact`
- `Name`
- `Email`
- `Role`
- `Start date`
- `Send invitation email`
- `Save contact`
- `Cancel`
- `Name is required`
- `Name must be at least 2 characters`
- `Email is required`
- `Enter a valid email address`
- `Email already exists`
- `Role is required`
- `Start date is required`
- `Start date cannot be in the past`
- `Invitation consent is required`

Role option values are `Designer`, `Engineer`, and `PM`. Dates use YYYY-MM-DD.

## Verify manually

1. Open the modal and submit an empty form; all required-field errors appear.
2. Submit a one-character name, invalid email and yesterday's date; each has its own error.
3. Correct only the name; other errors remain.
4. Save valid values, then reopen: the contact is listed and the form is empty.
5. Submit an existing email; the modal stays open with a duplicate error.
6. Cancel and Escape leave the list unchanged.

## Constraints

- Give every field an accessible label and the modal an accessible dialog role and name.
- Keep form values separate from stored contacts; do not persist validation errors.
- No server, database, localStorage or actual email is needed.

## Run tests

```bash
pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.en.test.tsx
```

Mark complete when requirements, tests and manual checks are satisfied. AI evaluation: `$rehab-eval 2 en`.
