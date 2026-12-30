# Design

## Context

See proposal.md for motivation. `Profile.tsx` currently owns the Firestore subscription, the save, the first-run form and the Home cards. `Header` is its sibling, so it cannot tell whether a quit date exists. There is no router and no test framework.

## Goals / Non-Goals

**Goals:**

- One form for first run and Settings, so later profile fields are added in one place.
- One Firestore subscription shared by the header, Home and Settings.

**Non-Goals:**

- URLs or browser history for screens.
- Adding a test framework.

## Decisions

**Screen switching: state in `App`.** `App` holds `"home" | "settings"` and passes callbacks down. It resets to `"home"` on logout, so the next login does not open Settings. Alternative: TanStack Router, which was removed earlier; the user chose not to bring it back.

**`useProfile(user)` hook, called once in `App`.** It holds the subscription and returns the profile, a loaded flag and a save function. It clears its state when the user changes, so one account never sees another's data. Alternative: calling the hook in each component, which would open several subscriptions.

**Merge saves.** `setDoc(..., { merge: true })` replaces the full overwrite, so saving some fields never deletes others.

**Shared `ProfileForm`.** It takes an optional initial quit date, a submit label, `onSave` and an optional `onCancel`. It validates on submit and shows the error next to the field. It reads its initial value once on mount, so a snapshot arriving mid-edit does not overwrite what the user typed.

**Local time prefill.** `datetime-local` needs `yyyy-MM-dd'T'HH:mm` in local time. Use date-fns `format`; `toISOString()` would shift the value to UTC.

**Do not wait for the server before returning Home.** Firestore applies the write locally at once, and its promise does not settle while offline, so awaiting it would leave the user stuck on Settings. Failures are logged to the console, as `Login.tsx` does.

**Header action depends on the quit date.** With a quit date, the header shows the gear; otherwise it shows Logout, including while the profile loads. The user can therefore always log out, even if loading fails.

**Icon button as a `Button` variant.** `Button` gets a `variant` of `"default"` or `"icon"`. The icon variant has no border or background. The icon is muted and turns to the full text colour on hover, and it keeps the browser's focus outline. The clickable area stays at least 44x44px. Alternative: a separate `IconButton` component, which would repeat the button's props and behaviour.

## Risks / Trade-offs

- [The back button leaves the app instead of closing Settings] → Accepted; Cancel returns to Home. Revisit when more screens are added.
- [A rejected save is only logged, and the old date reappears on Home] → Accepted for now; it matches existing error handling.
- [Logout briefly shows before the gear on load] → Accepted in exchange for never trapping the user.
