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
- **THEN** it appears within 10 seconds, without a reload

#### Scenario: Quit date moved later
- **WHEN** a user with Week One changes their quit date to 2 days ago
- **THEN** only First Step and Double Down are earned

### Requirement: Recent achievements on Home
The system SHALL show the user's last 3 earned achievements on Home, newest first.

#### Scenario: More than three earned
- **WHEN** a user quit 5 weeks ago
- **THEN** Home shows Full Moon, Fortnight and Week One, in that order

#### Scenario: Fewer than three earned
- **WHEN** a user quit 2 days ago
- **THEN** Home shows only Double Down and First Step, in that order

#### Scenario: None earned
- **WHEN** a user quit less than 1 day ago
- **THEN** the achievements card shows no badges, only the next achievement

### Requirement: Badge appearance
The system SHALL show each earned achievement as a badge in its rarity's color, with its title, rarity and time as text.

#### Scenario: Rarity without color
- **WHEN** a user cannot tell the rarity colors apart
- **THEN** they can still read each badge's rarity

### Requirement: Next achievement
The system SHALL show the title of the next achievement and the time left until it is earned.

#### Scenario: Next achievement available
- **WHEN** a user quit 5 days ago
- **THEN** Home shows that Week One is next, in 2 days

#### Scenario: All earned
- **WHEN** a user quit more than 10 years ago
- **THEN** no next achievement is shown
