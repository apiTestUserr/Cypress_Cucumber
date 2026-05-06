Feature: Video Page

  Scenario: Navigate to and play a video
    Given I am on the home page
    When I click on the "Catalogue" link
    Then I should be redirected to the "video" page
    When I filter animes by "free"
    When I click the play button on video 0
    Then I should see the list of episodes
    When I select episode 0
    Then the episode should start playing