# smoke-free-time Specification

## Purpose

Shows users how long they have been smoke-free, as the main number on Home, and how close they are to their next achievement.

## Requirements

### Requirement: Time since last cigarette
The system SHALL show the time since the user's quit date as a clock with hours, minutes and seconds that updates every second. Days SHALL be added from the first full day, and months and years from the first full month and year.

#### Scenario: First day
- **WHEN** a user quit 5 hours, 12 minutes and 9 seconds ago
- **THEN** the clock shows 05:12:09

#### Scenario: After a day
- **WHEN** a user quit 1 day, 2 hours, 14 minutes and 9 seconds ago
- **THEN** the clock shows 1d 02:14:09

#### Scenario: After a month
- **WHEN** a user quit 2 months, 4 days, 3 hours, 12 minutes and 45 seconds ago
- **THEN** the clock shows 2mo 4d 03:12:45

#### Scenario: Screen reader
- **WHEN** a screen reader reads the clock
- **THEN** it reads the time in words, and does not announce every second

### Requirement: Progress to next achievement
The system SHALL show a gold ring next to the clock, filled by the share of the next achievement's time that has passed since the quit date, with the time left and the achievement's title as text.

#### Scenario: On the way
- **WHEN** a user quit 5 days ago
- **THEN** the ring is about 71% filled and the text says 2 days to Week One

#### Scenario: All achievements earned
- **WHEN** a user quit more than 10 years ago
- **THEN** the ring is full and there is no text about a next achievement

### Requirement: Time in the ring
The system SHALL show the number of full days since the quit date inside the ring, or full hours on the first day, or full minutes in the first hour.

#### Scenario: Days
- **WHEN** a user quit 12 days and 4 hours ago
- **THEN** the ring shows 12 days

#### Scenario: First day
- **WHEN** a user quit 5 hours ago
- **THEN** the ring shows 5 hours

#### Scenario: First hour
- **WHEN** a user quit 20 minutes ago
- **THEN** the ring shows 20 minutes
