# Spec Delta

## ADDED Requirements

### Requirement: Logged-in account
The system SHALL show in Settings, next to Logout, which account the user is logged in with, by the name their login provider gives.

#### Scenario: Account with a name
- **WHEN** a user whose account name is Sam Jansen opens Settings
- **THEN** Settings shows "Logged in as Sam Jansen"

#### Scenario: Account without a name
- **WHEN** a user whose account has an email address but no name opens Settings
- **THEN** Settings shows "Logged in as" with their email address

#### Scenario: No name or email address
- **WHEN** a user whose account has neither opens Settings
- **THEN** Settings shows Logout without a "Logged in as" line
