# Tasks

There is no test framework, so tasks are verified with `npm run build`, `npm run lint` and checks in the running app.

## 1. Data

- [x] 1.1 Add a helper in `utils/milestones.ts` that returns all milestones with their status, including upcoming ones after the next, and base the ones on Home on it; verify the counts for 5 minutes, 26 hours and over 20 years, and that Home still shows the same milestones

## 2. Timeline

- [x] 2.1 Move the timeline out of the `Milestones` card into its own component, with options for all descriptions and source links; verify the card looks the same as before
- [x] 2.2 Mark the line as completed up to the current milestone and show the progress bar only at the next one; verify with none, some and all milestones reached

## 3. Dialog

- [x] 3.1 Add the reached count and "View all" button to the card, and the dialog with the full timeline; verify all 34 are shown, New identity has no source link, and a milestone changes to reached while the dialog is open
- [x] 3.2 Open the dialog at the current milestone without scrolling Home behind it or moving focus off the dialog; verify for 5 minutes, 27 hours, 1 year and over 20 years, and that a refresh doesn't change the scroll position

## 4. Integration check

- [x] 4.1 Verify `npm run build` and `npm run lint` pass
- [x] 4.2 Verify closing by button, Escape and a click outside, with focus returning to the right "View all" button, and that the achievements dialog still works
- [x] 4.3 Verify the dialog at 390px, 640px, 1024px and 1280px, without horizontal scrolling or clipped popovers
