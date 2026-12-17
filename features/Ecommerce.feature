Feature: E2E test of ecommerce website

 Scenario: Placing an order
    Given login with "standard_user" and "secret_sauce"
    When add "Sauce Labs Backpack" to cart
    Then verify "Sauce Labs Backpack" is added to the cart
    When user information "Aswathy","Aneesh","123456" are filled
    Then verify the Thank You page
    When logout from the application