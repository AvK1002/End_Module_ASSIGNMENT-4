@Registration
Feature: User Registration
  As a new customer
  I want to register on Demo Web Shop
  So that I can use the shopping features

  Scenario: Register a new user with Excel data
    Given I have registration data from Excel row 1
    And I navigate to the Demo Web Shop registration page
    When I select the male gender
    And I enter the Excel registration details
    Then the registration success message should be displayed
