# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Login Success
- Location: tests\demoblaze.spec.js:57:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('#nameofuser')
Expected: "Welcome aswathyp"
Received: ""
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('#nameofuser') with timeout 5000ms
  - waiting for locator('#nameofuser')
    11 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
       - unexpected value ""
    - waiting for "https://demoblaze.com/index.html" navigation to finish...
    - navigated to "https://demoblaze.com/index.html"
    2 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
      - unexpected value ""

```

```yaml
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: cart.html
    - listitem:
      - link "Log in":
        - /url: "#"
    - listitem
    - listitem
    - listitem:
      - link "Sign up":
        - /url: "#"
  - list:
    - listitem
    - listitem
    - listitem
  - img "First slide"
  - button "Previous"
  - button "Next"
- link "CATEGORIES":
  - /url: ""
- link "Phones":
  - /url: "#"
- link "Laptops":
  - /url: "#"
- link "Monitors":
  - /url: "#"
- list:
  - listitem:
    - button "Previous"
  - listitem:
    - button "Next"
```

# Test source

```ts
  1   | import {test,expect} from '@playwright/test'
  2   | 
  3   | test('Sign Up Success', async ({page})=>{
  4   | 
  5   |     await page.goto("https://demoblaze.com/index.html");
  6   | 
  7   |     await page.waitForTimeout(1000);
  8   | 
  9   |     const signupLink = page.locator('#signin2')
  10  |     await signupLink.click();
  11  | 
  12  |     const usernameField = page.locator('#sign-username')
  13  |     await usernameField.fill("aswathydarshan13");
  14  | 
  15  |     const passwordField = page.locator('#sign-password')
  16  |     await passwordField.fill("123");
  17  | 
  18  |     const dialogPromise = page.waitForEvent('dialog');
  19  | 
  20  |     const signupBtn = page.getByRole('button',{name:'Sign up'})
  21  |     await signupBtn.click();
  22  | 
  23  |     const dialog = await dialogPromise;
  24  | 
  25  |     console.log("Signup alert:", dialog.message());
  26  | 
  27  |     expect(dialog.message()).toBe("Sign up successful.");
  28  | 
  29  |     await dialog.accept();
  30  | })
  31  | 
  32  | test('Sign Up Close', async ({page})=>{
  33  | 
  34  |     await page.goto("https://demoblaze.com/index.html")
  35  | 
  36  |     await page.waitForTimeout(1000)
  37  | 
  38  |     const signupLink = page.locator('#signin2')
  39  |     await signupLink.click()
  40  | 
  41  |     const usernameField = page.locator('#sign-username')
  42  |     await usernameField.fill("aswathydfd")
  43  | 
  44  |     const passwordField = page.locator('#sign-password')
  45  |     await passwordField.fill("123")
  46  | 
  47  |     await page.waitForTimeout(2000)
  48  | 
  49  |     const closeBtn = page.getByRole('button',{name:'Close'})
  50  |     await closeBtn.nth(0).click()
  51  |     console.log("Sign up modal closed")
  52  | 
  53  |     await page.waitForTimeout(1000)
  54  | 
  55  | })
  56  | 
  57  | test ('Login Success',async({page})=>{
  58  | 
  59  |     await page.goto("https://demoblaze.com/index.html")
  60  |     const loginLink = page.locator('#login2')
  61  |     await loginLink.click()
  62  | 
  63  |     const usernameField = page.locator('#loginusername')
  64  |     await usernameField.fill('aswathyp')
  65  | 
  66  |     const passwordField = page.locator('#loginpassword')
  67  |     await passwordField.fill('123')
  68  | 
  69  |     const loginBtn = page.getByRole('button',{name:'Log in'})
  70  |     await loginBtn.click()
  71  | 
  72  |     const loggedInUser = page.locator('#nameofuser')
> 73  |     await expect (loggedInUser).toHaveText('Welcome aswathyp')
      |                                 ^ Error: expect(locator).toHaveText(expected) failed
  74  |     console.log("Logged in successfully")
  75  | 
  76  | })
  77  | 
  78  | test('Login Fail - invalid username and valid password',async({page})=>{
  79  | 
  80  |     await page.goto("https://demoblaze.com/index.html");
  81  | 
  82  |     const loginLink = page.locator('#login2')
  83  |     await loginLink.click();
  84  | 
  85  |     const usernameField = page.locator('#loginusername')
  86  |     await usernameField.fill('aswathypsdjskdjs');
  87  | 
  88  |     const passwordField = page.locator('#loginpassword')
  89  |     await passwordField.fill('123');
  90  | 
  91  |     const dialogPromise = page.waitForEvent('dialog');
  92  | 
  93  |     const loginBtn = page.getByRole('button',{name:'Log in'})
  94  |     await loginBtn.click();
  95  | 
  96  |     const dialog = await dialogPromise;
  97  | 
  98  |     console.log("Alert with invalid username and valid pwd:", dialog.message());
  99  | 
  100 |     expect(dialog.message()).toBe("User does not exist.");
  101 | 
  102 |     await dialog.accept();
  103 | })
```