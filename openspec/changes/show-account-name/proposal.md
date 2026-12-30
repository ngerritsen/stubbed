# Proposal

## Why

Users can log in with Google, Microsoft or GitHub, but nothing in the app shows which account they are using. Someone with several accounts can't tell whether they are looking at the right one.

## What Changes

- Show "Logged in as" with the user's name above Logout in Settings.
- Show their email address if the account has no name, and nothing if it has neither.

The name comes from the login and is not stored. Out of scope: editing the name, and showing it on Home.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `user-profile`: Settings shows which account is logged in.

## Impact

- Code: `App.tsx` and `Settings.tsx`.
- Data: none.
- Dependencies: none added.
