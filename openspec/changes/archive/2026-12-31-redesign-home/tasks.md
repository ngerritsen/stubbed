# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Shared pieces

- [x] 1.1 Move the share of time passed to `utils/timeline.ts` and use it for achievements; verify the achievement bars are unchanged
- [x] 1.2 Move the refresh in `Profile` to a hook that takes an interval; verify Home still refreshes every 10 seconds

## 2. Time card

- [x] 2.1 Add helpers for the clock text and for the number in the ring; verify every example in the smoke-free-time spec
- [x] 2.2 Add the time card with the ring, the clock and the next achievement, replacing the current one; verify it ticks every second without the other cards rendering, on the first hour, first day, after a month and with all achievements earned

## 3. Body recovery

- [x] 3.1 Add a helper for the previous, current and next milestone; verify the milestones spec's examples for 5 minutes, 30 minutes, 26 hours and over 20 years
- [x] 3.2 Turn the `Milestones` card into the "Body recovery" timeline with a progress bar at the next milestone, and remove the "Next milestone" line; verify the 27-hour example, the popover, and that long titles don't squash the icons

## 4. Savings

- [x] 4.1 Add the usual spending per month and per year to `utils/money.ts` and the `Money` card; verify the savings spec's example, a currency without decimals, and that the prompt for missing info shows no amounts

## 5. Layout

- [x] 5.1 Limit the page width, header included, and order the cards as in the design; verify Home, Settings, first run and login still look right

## 6. Integration check

- [x] 6.1 Verify `npm run build` and `npm run lint` pass
- [x] 6.2 Verify Home at 390px, 640px, 1024px, 1280px and 1920px, without empty-looking cards, horizontal scrolling or clipped popovers, also with a clock of more than 10 years
