# Spec Delta

## ADDED Requirements

### Requirement: Achievement progress
The system SHALL show a progress bar in the rarity's color under each achievement on Home that is not earned yet, filled by the share of its time that has passed since the quit date.

#### Scenario: Partly on the way
- **WHEN** a user quit 5 days ago
- **THEN** the bar under Week One is about 71% filled

#### Scenario: Several unearned achievements
- **WHEN** a user quit 12 hours ago
- **THEN** the bars under First Step, Double Down, Hat Trick and Week One are about 50%, 25%, 17% and 7% filled

#### Scenario: Earned achievement
- **WHEN** an achievement is earned
- **THEN** it has no progress bar

#### Scenario: Progress while Home is open
- **WHEN** the user stays on Home
- **THEN** the bars keep up with the time passed, without a reload

#### Scenario: Screen reader
- **WHEN** a screen reader reads a progress bar
- **THEN** it says which achievement it belongs to, the percentage and the time left

### Requirement: Time left until an achievement
The system SHALL show the time left until an achievement is earned in a popover when the user hovers, taps or moves keyboard focus to its progress bar.

#### Scenario: Hover
- **WHEN** a user who quit 5 days ago hovers the bar under Week One
- **THEN** a popover says 2 days are left, and it disappears when they move away

#### Scenario: Touch
- **WHEN** the user taps a progress bar on a touch screen
- **THEN** its popover opens, and it closes when they tap elsewhere

#### Scenario: Keyboard
- **WHEN** the user moves keyboard focus to a progress bar
- **THEN** its popover opens, and it closes when focus moves on or they press Escape

## REMOVED Requirements

### Requirement: Next achievement
**Reason**: Progress bars show how close every unearned achievement is, not only the next one.
**Migration**: The title is on the badge, and the time left is in the popover of its progress bar.
