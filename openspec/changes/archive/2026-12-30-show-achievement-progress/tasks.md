# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Progress data

- [x] 1.1 Add a helper in `utils/achievements.ts` for the share of an achievement's time that has passed since the quit date, between 0 and 1; verify the spec's examples for 12 hours and 5 days, and 0 right after quitting

## 2. Home card

- [x] 2.1 Add a `ProgressBar` component with a thin bar, a taller area for hover and tap, a popover, and a label, percentage and time left for screen readers; verify the popover opens and closes by hover, tap, focus and Escape as in the spec
- [x] 2.2 Show it under each unearned badge in the rarity color, lined up at the bottom of the row even when a title wraps; verify none, two, three and all earned by changing the quit date in Settings, and that the bars move without a reload
- [x] 2.3 Remove the next achievement line and the code only it used; verify no unused code is left

## 3. Integration check

- [x] 3.1 Verify `npm run build` and `npm run lint` pass
- [x] 3.2 Verify Home at 390px, 640px, 1024px and 1280px, without horizontal scrolling and with every popover fully visible, including those at the edges of the card
