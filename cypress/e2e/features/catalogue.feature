Feature: catalogue pages feature
   
   
    Scenario Outline: Filter catalogue by various types and sub-categories
    Given I am on the home page
    When I click on the "<page>" link with subPage
    And I click on "<SubCategory>" in the sub-menu
    Then the checkbox for "<page>" should be checked
    And the checkbox for "<SubCategory>" should be checked

    Examples:
      | page         | SubCategory         |
      | Séries       | Animation japonaise |
