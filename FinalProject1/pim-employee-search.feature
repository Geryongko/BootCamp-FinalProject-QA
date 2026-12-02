Feature: PIM employee search
  Verify that the employee list can find an existing employee and show an empty state.

  Background:
    Given I am signed in as Admin
    And I am on PIM > Employee List

  Scenario: Search finds an employee by an existing employee ID
    When I search for employee ID "0295"
    Then the employee list includes a record with ID "0295"

  Scenario: Search displays an empty state for an unknown employee ID
    When I search for employee ID "NO-SUCH-ID-999"
    Then the employee list displays "No Records Found"
