Feature: Negative Login Scenarios

Background:
    Given user is navigated to the Ecommerce Website

Scenario Outline: Login with valid username and invalid password
    When login with valid "<username>" and invalid "<password>"
    Then verify invalid password error message is displayed

    Examples:
        | username      | password |
        | standard_user | jhjklskj |

Scenario Outline: Login with invalid username and valid password
    When login with invalid "<username>" and valid "<password>"
    Then verify invalid username error message is displayed

    Examples:
        | username | password     |
        | sdhjshd  | secret_sauce |

Scenario Outline: Login without username
    When login with no username and valid "<password>"
    Then verify no user name error message is displayed

    Examples:
        | password     |
        | secret_sauce |

Scenario Outline: Login without password
    When login with valid "<username>" and no password
    Then verify no password error message is displayed

    Examples:
        | username      |
        | standard_user |