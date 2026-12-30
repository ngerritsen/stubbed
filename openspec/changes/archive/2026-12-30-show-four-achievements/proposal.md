# Proposal

## Why

The achievements card is almost empty for users who just quit, which is when they need encouragement most. Always showing 4 badges, including the next ones to earn, fills the card and gives users something visible to work toward.

## What Changes

- Always show 4 achievements on Home: the last 3 earned and the next one.
- With fewer than 3 earned, fill the remaining places with the next ones to earn. With all earned, show the last 4.
- Order badges from oldest to newest, so the next one comes last. This was newest first.
- Grey out badges that aren't earned yet and mark them with a lock.

The line with the next achievement and the time left stays as it is.

Out of scope: a page with all achievements, and changes to the achievements themselves.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `achievements`: Home always shows 4 achievements in order of time, including ones not earned yet, which get their own appearance.

## Impact

- Code: `utils/achievements.ts`, `Achievements.tsx` and `AchievementBadge.tsx`.
- Data: none.
- Dependencies: none added.
