# Proposal

## Why

When the server rejects a profile save, the app undoes the change and only logs the error to the console. The user sees their old values come back, or an empty first-run form, without knowing why.

## What Changes

- Show an error message when a profile save is rejected, on whichever screen the user is on.
- Offer "Try again", which saves the same values without retyping them, and a way to dismiss the message.

Out of scope: errors when logging in or loading the profile, and a message for saves that are still waiting for a connection.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `user-profile`: Adds what happens when saving the profile fails.

## Impact

- Code: `useProfile.ts`, `App.tsx`, and `Notice.tsx`, which exists but is not used anywhere yet.
- Data and dependencies: none.
