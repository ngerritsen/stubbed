# Design

## Context

`useProfile` saves without waiting: Firestore applies the write locally at once, the user returns to Home, and a rejection arrives later. On rejection Firestore restores the old values by itself, and the hook only logs the error. By then the form is gone, and on first run it comes back empty.

## Goals / Non-Goals

**Goals:**

- Keep saving instant, also offline.
- Keep the rejected values so the user does not have to retype them.

**Non-Goals:**

- A general notification system.
- Keeping rejected values after a page reload.

## Decisions

**Keep not waiting for the server.** The message appears after the fact. Alternative: stay on Settings until the server confirms, which would leave offline users stuck because the promise does not settle.

**`useProfile` holds the failed save.** It stores the rejected values with the user id, and returns whether a save failed, a retry function and a dismiss function. Like the profile snapshot, a failure of another user is ignored. The error is still logged for debugging.

**Only the newest save counts.** Each save gets a number, and a rejection is ignored when a newer save has started. The form always saves every field, so the newest save replaces the older ones.

**Message above the screen content in `App`.** The user can be on Home, Settings or first run when the rejection arrives, so one place under the header covers all three. It uses `role="alert"` so screen readers announce it.

**Reuse `Notice`.** It is unused today and has a border colour but no border. It gets the card look with the danger colour, matching the form errors. The buttons are the existing `Button`, with the `icon` variant for dismiss.

**One plain text for all causes.** "Your changes weren't saved." Users cannot act on Firestore error codes, and the console has the details.

## Risks / Trade-offs

- [Retrying a permission error fails again] → The message returns, and the user can dismiss it.
- [New values flash on Home before being undone] → Accepted as the price of instant saving; the message now explains it.
