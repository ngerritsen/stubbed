# Proposal

## Why

Settings replaces Home, while achievements and milestones open in a dialog on top of it. Opening Settings in a dialog too keeps users in place and makes the app consistent.

## What Changes

- Open Settings in a dialog over Home, from the header and from "Complete your profile" in the savings card.
- Close it on saving, Cancel, the close button or Escape. Clicks outside do nothing, so a misclick doesn't lose what the user typed.
- Remove the separate Settings screen.

Out of scope: the form fields, validation, Logout, the first-run page, and a warning about unsaved changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `user-profile`: Settings is a dialog, which changes how it opens and closes and when a failed save message can be read.

## Impact

- Code: `App.tsx`, `Settings.tsx`, `Dialog.tsx`, `Header.tsx`, and `Button.tsx` or `Money.tsx` if needed for focus.
- Data: none.
- Dependencies: none added.
