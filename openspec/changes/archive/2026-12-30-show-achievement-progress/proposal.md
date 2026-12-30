# Proposal

## Why

The achievements card shows 4 badges, but how close the next ones are is only in a line of text below them, and only for one badge. A progress bar under each unearned badge shows it at a glance, right where it belongs.

## What Changes

- Remove the line with the next achievement and the time left.
- Show a progress bar under each achievement that isn't earned yet, measured from the quit date.
- Show the exact time left in a popover when the user hovers, taps or focuses the bar.

Out of scope: progress for milestones, and a visible percentage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `achievements`: The next achievement line is replaced by progress on every unearned badge, with the time left on demand.

## Impact

- Code: `Achievements.tsx`, `AchievementBadge.tsx`, `utils/achievements.ts`, plus a new progress bar component.
- Data: none.
- Dependencies: none added.
