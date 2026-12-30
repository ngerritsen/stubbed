# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Achievement data

- [x] 1.1 Add `Rarity` and `Achievement` types, and the 14 achievements from the spec in `constants/achievements.ts`, ordered by time, with these icons: shoe prints, dice, hat wizard, shield, chess rook, moon, hammer, compass, medal, fire, dragon, gem, trophy, crown; verify the build passes and the list matches the spec
- [x] 1.2 Add helpers in `utils/achievements.ts` for the last 3 earned (newest first) and the next achievement, sharing the lookup with `utils/milestones.ts` instead of copying it; verify the spec's examples for 23 hours, 1 day, 2 days, 5 days, 5 weeks and over 10 years, and that milestones still show the same result

## 2. Home card

- [x] 2.1 Add an achievement badge using `HexBadge` with the icon inside, in the rarity color, and title, rarity and time as text; verify all five rarities show their own color
- [x] 2.2 Add an `Achievements` card with the recent badges and the next achievement, and show it on Home; verify none, two, three and all earned by changing the quit date in Settings

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify Home at phone width (390px) and desktop width, with three badges side by side and no horizontal scrolling
