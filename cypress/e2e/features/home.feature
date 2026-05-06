Feature: Home Page Navigation

  Background:
    Given I am on the home page

  Scenario Outline: Navigate to different pages from home
    When I click on the "<page>" link
    Then I should be redirected to the "<expected_uri>" page

  Examples:
    | page       |expected_uri|
    | Catalogue  |video       |    
    | Nouveautés |new-on-adm  |

  Scenario: Verify home page elements
    Then the page title should be "ADN | Anime streaming en VOSTFR et VF"