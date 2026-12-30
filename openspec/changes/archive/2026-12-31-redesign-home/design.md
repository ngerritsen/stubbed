# Design

## Context

See proposal.md for motivation. The look follows the "Stubbed - Style Direction" designs: flat dark surfaces, Cinzel only for names and titles, Inter with tabular numbers for figures, and gold only for progress and rewards.

`Profile` refreshes the current date every 10 seconds and passes it to every card. `ProgressBar` already offers a bar with a popover for the time left.

## Goals / Non-Goals

**Goals:**

- Reuse the achievement and milestone lookups and the existing progress bar.
- Tick every second without rendering all of Home every second.

**Non-Goals:**

- A chart, animation or layout library.
- Bringing over the other screens from the designs.

## Decisions

**The time card keeps its own clock.** It updates every second, while the other cards keep the 10-second refresh. Both use one shared hook with the interval as input. Alternative: refresh all of Home every second, which is simpler but renders four cards for one that needs it.

**Ring as plain SVG.** Two circles, the front one filled with `stroke-dasharray`, as in the original Home design. The ring is decorative: the text next to it carries the same information, so screen readers skip it.

**Clock for screen readers.** The ticking digits are hidden from screen readers, with the same time in words next to them, using the existing duration format. It is not a live region, so nothing is announced on its own.

**One progress calculation.** The share of time passed is now in the achievements helper. It moves next to the shared lookup in `utils/timeline.ts`, so achievements, milestones and the ring all measure from the quit date in the same way.

**Milestone status by icon and text.** Reached gets a check, current its own icon and larger title, next a muted icon and the bar. Hidden text names the status for screen readers.

**Green for reached milestones, gold for progress.** Green is what the milestone card uses today and what the designs use for recovery. The ring and the next milestone's bar are gold.

**Layout.** The page gets a maximum width of about 1100px, header included. Time and achievements span the full width, with recovery and savings side by side between them from 1024px. Below that everything stacks in the same order, so visual and reading order always match.

## Risks / Trade-offs

- [The clock can be up to 10 seconds ahead of the other cards] → Accepted: a badge may turn earned a few seconds after the ring moves on, which is within the 10 seconds the achievements spec allows.
- [The ring and the first unearned badge show the same progress] → Accepted: the ring is the headline, the card has the details.
- [Long clocks may not fit next to the ring on phones] → Check "10y 11mo 30d 23:59:59" at 390px, and let it wrap before the hours if needed.
