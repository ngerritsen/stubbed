# Design

## Context

See proposal.md for motivation. First run and Settings already share `ProfileForm`, and `useProfile` already does merge saves. Home is shown as soon as a quit date exists, so existing users reach it without the new values. There is no test framework.

## Goals / Non-Goals

**Goals:**

- Keep one form and one validation path for all profile info.
- Keep the savings calculation separate from the components that show it.

**Non-Goals:**

- Adding a form, currency or test library.

## Decisions

**Data shape.** `Profile` gains optional `cigarettesPerDay`, `cigarettesPerPack`, `packPrice` (numbers) and `currency` (ISO 4217 code). They are flat, like `quitDate`, so merge saves work as they do now.

**Home still depends only on the quit date.** Users missing the new values keep their time and milestones, and only the money card asks for the rest. Alternative: sending them back to the first-run form, which would block Home for data that one card needs.

**One calculation.** A function in `utils/money.ts` returns all three totals:

```
cigarettes = floor(days since quitting * cigarettesPerDay), at least 0
packs      = cigarettes / cigarettesPerPack
money      = packs * packPrice
```

Counting whole cigarettes matches today's behaviour, and deriving the rest from it keeps the three numbers consistent. The hardcoded price and daily count are removed.

**Currencies from the browser.** `Intl.supportedValuesOf("currency")` gives the codes, `Intl.DisplayNames` the names, and `Intl.NumberFormat` the right decimals per currency. Alternative: a hand-kept list, which is shorter but needs upkeep and always misses someone. The list differs slightly per browser, so a saved code that is not in it is added to the options.

**Native `<select>` for currency.** It supports typing to find an option and works well on phones. Alternative: a searchable custom dropdown, which is a lot of work for a field set once.

**Form handling.** `ProfileForm` takes the current profile, reads its values on submit, validates every field and keeps one error per field, so all problems show at once. Number fields use `type="number"`, which handles the user's decimal separator. Defaults apply only when nothing is saved: 20 cigarettes per pack and EUR.

**Pack cost has no decimal limit.** The number of decimals differs per currency, so the form accepts any amount of 0 or more, and formatting takes care of display.

## Risks / Trade-offs

- [Changing currency does not convert the cost] → Cost and currency sit next to each other in the form, so the user sees both.
- [A price change also changes past savings] → Accepted; price history is out of scope.
- [A longer first-run form may put people off] → Four short fields, two with defaults.
- [Firestore rules may reject the new fields] → Verify saving against the real project before archiving.
