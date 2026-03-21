Feature: Horizon Solution website home page
  As a user
  I want to navigate the Horizon Solutions Website
  So that I can validate key UI elements

  Scenario: Open login page and Login with validated credentials
    Given Application is on login page
    And User enter valid Credentials
    When I click the "Log in" button
    Then I should see the home page
  