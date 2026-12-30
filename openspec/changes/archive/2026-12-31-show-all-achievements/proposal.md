# Proposal

## Why

Home shows 4 of the 14 achievements, so users can't look back at everything they earned or see the epic and legendary ones that are still ahead. Seeing the whole collection gives them more to be proud of and more to aim for.

## What Changes

- Show how many achievements are earned in the achievements card, with a "View all" button.
- Open a dialog with all achievements in a grid, in order of time, using the same badges as on Home.
- Close the dialog with a close button, Escape or a click outside it.

Out of scope: filters, a detail view per achievement, and the dates they were earned.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `achievements`: Home shows how many are earned, and all achievements can be viewed in a dialog.

## Impact

- Code: `Achievements.tsx`, `AchievementBadge.tsx`, `ProgressBar.tsx` and `utils/achievements.ts`, plus a new dialog component.
- Data: none.
- Dependencies: none added; the dialog uses the browser's own dialog element.
