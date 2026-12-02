Feature: Admin user search
  Verify that the Admin user list returns matching users and handles empty results.

  Background:
    Given I am signed in as Admin
    And I am on Admin > User Management > System Users

  Scenario: Search finds the existing Admin account
    When I search for username "Admin"
    Then the results include username "Admin" with role "Admin" and status "Enabled"

  Scenario: Search displays an empty state when no user matches
    When I search for username "no-such-user-qa-999"
    Then the user table displays "No Records Found"
