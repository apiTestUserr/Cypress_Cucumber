Feature: New on ADN page

  Scenario: Verify new content
    Given I am on the home page
    When I click on the "Nouveautés" link
    Then I should be redirected to the "new-on-adn" page
    And the page title should be "ADN | Anime streaming en VOSTFR et VF"
    And I should see a list of new anime content



