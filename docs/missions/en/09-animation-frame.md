# Mission 09: Animation Frame

[Common requirements](./common-requirements.md)

## Purpose

Batch drag preview updates using requestAnimationFrame.

## Target file

`apps/web/src/missions/animation-frame/Exercise.tsx`

## Starter behavior

The starter immediately commits every pointer move. Keep drag coordinates relative to the original grab position. On release, keep the latest drag position even if a frame is still pending. On pointer cancel, discard any uncommitted movement and retain the last committed position.

## Requirements

- Track pointer movement only during a drag; keep the latest coordinates.
- Commit the latest coordinates at most once per animation frame using requestAnimationFrame.
- Preserve the final position on release and cancel pending frames on cancel or unmount.

## Manual verification

- Drag quickly and observe the preview and update count.
- Release the pointer and check that subsequent movement does not change the position.

## Retrospective

- How does frame scheduling differ from fixed timer throttling?
- Why store pending coordinates separately from rendered state?

## Test

```bash
pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.test.tsx
```
