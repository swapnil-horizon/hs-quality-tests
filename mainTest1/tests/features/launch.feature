Feature: Launch Browser

  Scenario: Open application URL
    Given I launch the browser
    When I navigate to "https://quality.horizonsolutions.ai/"
    Then the page should be opened
    Given I launch the browser
