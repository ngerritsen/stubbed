# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Data

- [x] 1.1 Add a helper in `utils/achievements.ts` that returns all achievements with whether each is earned, and base the 4 on Home on it; verify the counts for less than 1 day, 2 weeks and over 10 years, and that Home still shows the same 4

## 2. Dialog

- [x] 2.1 Add a reusable `Dialog` component on the browser's own dialog element, with a title, a close button that stays visible, and closing by Escape or a click outside; verify focus stays inside, returns to the button that opened it, and that the page behind does not scroll
- [x] 2.2 Let Escape close an open time-left popover before the dialog; verify both presses, by mouse and by keyboard

## 3. All achievements

- [x] 3.1 Add the earned count and "View all" button to the achievements card, and the grid with all achievements to the dialog, 3 columns on phones and 5 on wider screens; verify none, some and all earned, and that a badge changes to earned while the dialog is open

## 4. Integration check

- [x] 4.1 Verify `npm run build` and `npm run lint` pass
- [x] 4.2 Verify the dialog at 390px, 640px, 1024px and 1280px, without overlapping titles, clipped popovers or horizontal scrolling
