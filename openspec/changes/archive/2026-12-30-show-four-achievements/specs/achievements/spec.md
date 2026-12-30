# Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Recent achievements on Home`
- TO: `### Requirement: Achievements on Home`

## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Unearned badge appearance
The system SHALL show each achievement that is not earned yet as a greyed-out badge with a lock, with its title, rarity and time as text.

#### Scenario: Common achievement not earned
- **WHEN** a common achievement, whose rarity color is also grey, is not earned yet
- **THEN** its lock sets it apart from an earned common badge

#### Scenario: Screen reader
- **WHEN** a screen reader reads a badge that is not earned yet
- **THEN** it says that the achievement is not earned yet
