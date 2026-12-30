# Proposal

## Why

The quit date can only be entered once, on first run. A user who mistypes it has no way to fix it, and time, milestones and money saved all stay wrong. More profile info (pack price, pack size) is planned, so there needs to be a place to edit it.

## What Changes

- Add a Settings screen, opened from a gear icon in the header, where the quit date can be edited.
- Reject empty and future quit dates with a message, both on first run and in Settings.
- Move Logout from the header to Settings. It stays in the header until a quit date is set.

Out of scope: pack price, pack size, cigarettes per day, bottom navigation, and logging relapses. Editing the quit date is a correction, not a relapse, and keeps no history.

## Capabilities

### New Capabilities

- `user-profile`: The info a user provides about their quit attempt: entering it on first run, validating it, and editing it later.

### Modified Capabilities

None.

## Impact

- Code: `App.tsx`, `Header.tsx`, `Profile.tsx`, `Input.tsx`, `Button.tsx`, `utils/date.ts`, plus a new profile hook, form and Settings component.
- Data: the Firestore `profiles/{uid}` document keeps its shape. No migration.
- Dependencies: none added.
