# savings Specification

## Purpose

Shows users what they have saved since quitting, in money, cigarettes and packs, based on their own smoking habits and pack cost.

## Requirements

### Requirement: Cigarettes not smoked
The system SHALL show the number of whole cigarettes not smoked, based on the time since quitting and the user's cigarettes per day.

#### Scenario: Count after some time
- **WHEN** a user who smoked 10 cigarettes per day quit 2.55 days ago
- **THEN** Home shows 25 cigarettes not smoked

#### Scenario: Just quit
- **WHEN** a user quit less than one cigarette's worth of time ago
- **THEN** Home shows 0 cigarettes, 0 packs and no money saved

### Requirement: Packs not bought
The system SHALL show the number of packs not bought, with one decimal, as cigarettes not smoked divided by cigarettes per pack.

#### Scenario: Partial pack
- **WHEN** a user has not smoked 25 cigarettes and a pack holds 20
- **THEN** Home shows 1.3 packs not bought

### Requirement: Money saved
The system SHALL show money saved as the unrounded number of packs not bought times the cost of a pack.

#### Scenario: Amount
- **WHEN** a user has not smoked 25 cigarettes, a pack holds 20 and costs 12.00 euros
- **THEN** Home shows 15.00 euros saved

### Requirement: Currency format
The system SHALL show money saved in the user's chosen currency, with the number of decimals usual for that currency.

#### Scenario: Currency without decimals
- **WHEN** a user's currency is JPY
- **THEN** money saved is shown in yen without decimals

### Requirement: Missing profile info
The system SHALL ask the user to complete their profile instead of showing savings when their cigarettes per day, cigarettes per pack or pack cost is missing.

#### Scenario: Existing user without the new info
- **WHEN** a user with a saved quit date but no smoking habits or pack cost opens Home
- **THEN** time and milestones are shown as usual, and the savings card shows no amounts but offers a button to Settings

#### Scenario: Info completed
- **WHEN** that user fills in the missing info in Settings and saves
- **THEN** Home shows their savings

### Requirement: Usual spending
The system SHALL show what the user would have spent per month and per year if they still smoked, based on their cigarettes per day, cigarettes per pack and pack cost. A year counts as 365 days and a month as a twelfth of a year.

#### Scenario: Amounts
- **WHEN** a user smoked 10 cigarettes per day, a pack holds 20 and costs 12.00 euros
- **THEN** Home shows 182.50 euros per month and 2,190.00 euros per year

#### Scenario: Missing info
- **WHEN** a user's smoking habits or pack cost are missing
- **THEN** no monthly or yearly amount is shown
