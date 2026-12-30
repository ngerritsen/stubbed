# Proposal

## Why

Money saved assumes everyone smoked 10 cigarettes a day at €0.65 each, so the amount is wrong for almost every user. Asking for a user's own smoking habits and pack cost makes it real, and allows showing cigarettes and packs saved too.

## What Changes

- Ask for cigarettes per day, cigarettes per pack, cost of a pack and currency, on first run and in Settings.
- Calculate money saved from those values instead of fixed ones.
- Show cigarettes not smoked and packs not bought next to money saved.
- Ask existing users, who have a quit date but none of these values, to fill them in instead of showing a made-up amount.

Out of scope: exchange rates, price history (the current cost applies to the whole period), and bottom navigation.

## Capabilities

### New Capabilities

- `savings`: What a user has saved since quitting: money, cigarettes and packs, and how these are calculated and shown.

### Modified Capabilities

- `user-profile`: First run asks for smoking habits and pack cost as well as the quit date, and Settings lets the user change them.

## Impact

- Code: `types.ts`, `useProfile.ts`, `ProfileForm.tsx`, `Input.tsx`, `Settings.tsx`, `App.tsx`, `Profile.tsx`, `Money.tsx`, `utils/money.ts`, plus a new select component.
- Data: the Firestore `profiles/{uid}` document gains four optional fields. No migration. Firestore rules are not in this repo; if they restrict fields, they must allow the new ones.
- Dependencies: none added.
