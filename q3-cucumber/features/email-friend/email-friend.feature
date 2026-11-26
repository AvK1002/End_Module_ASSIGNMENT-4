@EmailFriend
Feature: Email a Friend
  Scenario: Email a book to a friend
    Given I am logged in for Email a Friend
    When I open a book for Email a Friend
    And I send the book to the friend using Excel data
    Then the Email a Friend confirmation should be displayed
