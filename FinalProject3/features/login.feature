Feature: OrangeHRM login
  Verify that users can authenticate and that invalid credentials are rejected.

  Background:
    Given I am on the OrangeHRM login page

  Scenario: Admin logs in with the public demo credentials
    When I enter username "Admin" and password "admin123"
    And I submit the login form
    Then the Dashboard page is displayed

  Scenario: Login is rejected when the password is incorrect
    When I enter username "Admin" and an incorrect password
    And I submit the login form
    Then an "Invalid credentials" message is displayed
    And I remain on the login page
