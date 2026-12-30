# Spec Delta

## ADDED Requirements

### Requirement: Usual spending
The system SHALL show what the user would have spent per month and per year if they still smoked, based on their cigarettes per day, cigarettes per pack and pack cost. A year counts as 365 days and a month as a twelfth of a year.

#### Scenario: Amounts
- **WHEN** a user smoked 10 cigarettes per day, a pack holds 20 and costs 12.00 euros
- **THEN** Home shows 182.50 euros per month and 2,190.00 euros per year

#### Scenario: Missing info
- **WHEN** a user's smoking habits or pack cost are missing
- **THEN** no monthly or yearly amount is shown
