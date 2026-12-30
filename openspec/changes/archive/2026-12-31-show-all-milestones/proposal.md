# Proposal

## Why

Home shows 3 of the 34 health milestones, so users can't read back what their body already recovered from, or see what is still ahead. The sources behind these health claims are in the code, but users never see them.

## What Changes

- Show how many milestones are reached in the Body recovery card, with a "View all" button.
- Open a dialog with all milestones as a vertical timeline, each with its description and a link to its source.
- Open the timeline at the current milestone, so users don't have to look for their place.

Out of scope: filters, changes to the milestones or their texts, and source links on Home.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `milestones`: Home shows how many are reached, and all milestones can be viewed in a dialog.

## Impact

- Code: `Milestones.tsx`, `Dialog.tsx` and `utils/milestones.ts`, plus a timeline component shared by the card and the dialog.
- Data: none.
- Dependencies: none added.
