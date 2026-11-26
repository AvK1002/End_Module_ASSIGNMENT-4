@Wishlist
Feature: Wishlist Management

  Scenario: Add a book to wishlist
    Given I am logged in with a valid Excel user
    When I navigate to the Books category
    And I select the book "Health Book"
    And I add the book to the wishlist
    And I navigate to the Wishlist page
    Then the selected book should be displayed in the wishlist
