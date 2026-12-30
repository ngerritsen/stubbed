# Proposal

## Why

Next to the achievements, the rest of Home looks empty: three wide cards with a few lines of text and no sense of progress. The original style direction puts progress first, with gold marking what the user has earned. Home should do the same.

## What Changes

- Make time since the last cigarette the main card: full width, with a clock that ticks every second and a ring that fills toward the next achievement.
- Turn the milestone card into "Body recovery": a short timeline of the previous, current and next milestone, with a progress bar instead of the "Next milestone" line.
- Show what the user would have spent per month and per year in the savings card.
- Limit the width of the page, and order the cards as time, recovery, savings, achievements.

Out of scope: craving buttons, quests, streaks and bottom navigation from the original designs, and changes to the achievements card itself.

## Capabilities

### New Capabilities

- `smoke-free-time`: The time since the user's last cigarette, and how close it brings them to their next achievement.
- `milestones`: Health milestones after quitting, and which of them Home shows.

### Modified Capabilities

- `savings`: Also shows the user's usual spending per month and per year.

## Impact

- Code: `App.tsx`, `Profile.tsx`, `Milestones.tsx`, `Money.tsx`, `utils/money.ts`, `utils/milestones.ts` and `utils/achievements.ts`, plus a new time card and ring. `ProgressBar` is reused.
- Data: none.
- Dependencies: none added.
