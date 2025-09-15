Feature: Homepage Verification

  Scenario: The homepage loads correctly
    Given I am on the "/" page
    Then I should see the text "It Works!"
