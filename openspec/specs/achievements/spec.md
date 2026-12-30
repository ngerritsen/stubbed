# achievements Specification

## Purpose

Rewards users with collectable badges for the time they have been smoke-free, with rarities that make longer streaks feel more special.

## Requirements

### Requirement: Achievement list
The system SHALL offer 14 achievements, each with a title, a rarity and a time since quitting. The rarities are common, uncommon, rare, epic and legendary.

#### Scenario: Common achievements
- **WHEN** a user has earned every achievement
- **THEN** the common ones are First Step (1 day), Double Down (2 days) and Hat Trick (3 days)

#### Scenario: Uncommon achievements
- **WHEN** a user has earned every achievement
- **THEN** the uncommon ones are Week One (1 week) and Fortnight (2 weeks)

#### Scenario: Rare achievements
- **WHEN** a user has earned every achievement
- **THEN** the rare ones are Full Moon (1 month), Iron Will (2 months) and Quarter Master (3 months)

#### Scenario: Epic achievements
- **WHEN** a user has earned every achievement
- **THEN** the epic ones are Half-Year Hero (6 months) and Reborn (9 months)

#### Scenario: Legendary achievements
- **WHEN** a user has earned every achievement
- **THEN** the legendary ones are Dragon Slayer (1 year), Unbreakable (2 years), Living Legend (5 years) and Immortal (10 years)

### Requirement: Earning achievements
The system SHALL treat an achievement as earned once its time has passed since the user's current quit date.

#### Scenario: Time reached
- **WHEN** a user quit exactly 1 day ago
- **THEN** First Step is earned

#### Scenario: Time not reached
- **WHEN** a user quit 23 hours ago
- **THEN** no achievement is earned

#### Scenario: Earned while Home is open
- **WHEN** an achievement's time passes while the user is on Home
- **THEN** it is shown as earned within 10 seconds, without a reload

#### Scenario: Quit date moved later
- **WHEN** a user with Week One changes their quit date to 2 days ago
- **THEN** only First Step and Double Down are earned

### Requirement: Achievements on Home
The system SHALL always show 4 achievements on Home, ordered by time with the shortest first: the last 3 earned and the next one. With fewer than 3 earned, the next ones SHALL fill the remaining places. With all earned, the last 4 SHALL be shown.

#### Scenario: More than three earned
- **WHEN** a user quit 5 weeks ago
- **THEN** Home shows Week One, Fortnight and Full Moon as earned, then Iron Will as not earned

#### Scenario: Fewer than three earned
- **WHEN** a user quit 2 days ago
- **THEN** Home shows First Step and Double Down as earned, then Hat Trick and Week One as not earned

#### Scenario: None earned
- **WHEN** a user quit less than 1 day ago
- **THEN** Home shows First Step, Double Down, Hat Trick and Week One, all as not earned

#### Scenario: One left to earn
- **WHEN** a user quit 6 years ago
- **THEN** Home shows Dragon Slayer, Unbreakable and Living Legend as earned, then Immortal as not earned

#### Scenario: Every achievement earned
- **WHEN** a user quit more than 10 years ago
- **THEN** Home shows Dragon Slayer, Unbreakable, Living Legend and Immortal, all as earned

### Requirement: Badge appearance
The system SHALL show each earned achievement as a badge in its rarity's color, with its title, rarity and time as text.

#### Scenario: Rarity without color
- **WHEN** a user cannot tell the rarity colors apart
- **THEN** they can still read each badge's rarity

### Requirement: Unearned badge appearance
The system SHALL show each achievement that is not earned yet as a greyed-out badge with a lock, with its title, rarity and time as text.

#### Scenario: Common achievement not earned
- **WHEN** a common achievement, whose rarity color is also grey, is not earned yet
- **THEN** its lock sets it apart from an earned common badge

#### Scenario: Screen reader
- **WHEN** a screen reader reads a badge that is not earned yet
- **THEN** it says that the achievement is not earned yet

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

### Requirement: Earned count
The system SHALL show how many of all achievements the user has earned, on Home and in the dialog with all achievements.

#### Scenario: Some earned
- **WHEN** a user quit 2 weeks ago
- **THEN** the achievements card says 5 of 14 are earned

#### Scenario: None earned
- **WHEN** a user quit less than 1 day ago
- **THEN** the achievements card says 0 of 14 are earned

### Requirement: View all achievements
The system SHALL let the user open a dialog from the achievements card that shows all achievements in a grid, ordered by time with the shortest first.

#### Scenario: Open
- **WHEN** the user chooses "View all" in the achievements card
- **THEN** a dialog shows all 14 achievements, from First Step to Immortal

#### Scenario: Earned and unearned
- **WHEN** the dialog is open
- **THEN** each badge looks and works as it does on Home, including the lock, progress bar and time left of those not earned yet

#### Scenario: Earned while open
- **WHEN** an achievement's time passes while the dialog is open
- **THEN** its badge and the earned count change within 10 seconds

#### Scenario: Small screen
- **WHEN** the achievements don't fit on the screen
- **THEN** the dialog scrolls, its close button stays visible, and Home behind it does not scroll

### Requirement: Close all achievements
The system SHALL close the dialog when the user chooses its close button, presses Escape or clicks outside it, and return keyboard focus to the "View all" button.

#### Scenario: Close button
- **WHEN** the user chooses the close button
- **THEN** the dialog closes and Home is shown as before

#### Scenario: Click outside
- **WHEN** the user clicks next to the dialog
- **THEN** it closes

#### Scenario: Escape
- **WHEN** the user presses Escape and no time-left popover is open
- **THEN** the dialog closes

#### Scenario: Escape with an open popover
- **WHEN** the user presses Escape while a time-left popover is open
- **THEN** only the popover closes, and pressing Escape again closes the dialog

#### Scenario: Keyboard focus
- **WHEN** the dialog is open and the user moves focus with the keyboard
- **THEN** focus does not reach the page behind it
