# Proposal

## Why

Milestones explain what quitting does for your health, but nothing on Home celebrates how long you've kept going. Collectable badges with rarities give users something to earn, and something to look forward to.

## What Changes

- Add 14 achievements, each earned after a set time smoke-free, from 1 day to 10 years.
- Give each achievement a rarity: common, uncommon, rare, epic or legendary.
- Add an achievements card to Home with the last 3 earned badges and the next one to earn.

Achievements follow from the quit date, like milestones, so nothing is stored and moving the quit date can add or remove them.

Out of scope: a page with all achievements, unlock notifications, and achievements not based on time.

## Capabilities

### New Capabilities

- `achievements`: Badges users earn for time smoke-free, their rarities, and how they are shown.

### Modified Capabilities

None.

## Impact

- Code: `types.ts` and `Profile.tsx`, plus a new achievements list, utility and card. The existing `HexBadge` and rarity colors are reused.
- Data: none.
- Dependencies: none added.
