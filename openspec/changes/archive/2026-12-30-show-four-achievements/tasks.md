# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Selection

- [x] 1.1 Replace `getRecentAchievements` in `utils/achievements.ts` with a helper that returns the 4 achievements to show, shortest time first, each with whether it is earned; verify the spec's examples for less than 1 day, 2 days, 5 weeks, 6 years and over 10 years, and that every number earned from 0 to 14 gives exactly 4

## 2. Home card

- [x] 2.1 Add the unearned look to `AchievementBadge`: greyed out, a lock, and text for screen readers; verify an earned and an unearned common badge are easy to tell apart, and that all text stays readable
- [x] 2.2 Show the 4 badges in the `Achievements` card, 2x2 on phones and 4 in a row on wider screens, and keep the next achievement line; verify none, two, three and all earned by changing the quit date in Settings, and that a badge changes to earned without a reload

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify Home at phone width (390px), just above and below the width where the cards go side by side (1024px), and desktop width, without cramped badges or horizontal scrolling
