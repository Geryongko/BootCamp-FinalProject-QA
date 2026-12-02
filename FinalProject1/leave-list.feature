Feature: Leave list search
  Verify that Leave List filters return an empty state when appropriate and can be reset.

  Background:
    Given I am signed in as Admin
    And I am on Leave > Leave List

  Scenario: Search shows the empty state when no leave matches the filters
    Given no leave record matches the selected search criteria
    When I search the leave list
    Then the leave table displays "No Records Found"

  Scenario: Reset restores the Leave List filters to their defaults
    Given I have entered non-default Leave List filters
    When I reset the Leave List filters
    Then text filters are cleared
    And dropdown filters return to their default selection
