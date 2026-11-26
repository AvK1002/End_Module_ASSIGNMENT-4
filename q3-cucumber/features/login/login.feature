@Login
Feature: User Login
  Scenario: Login with valid registered credentials
    Given I have valid registered credentials from Excel
    And I navigate to the Demo Web Shop login page
    When I enter the registered email and password
    Then the user should be logged in successfully
