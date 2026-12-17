# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Login Success
- Location: tests\demoblaze.spec.js:62:6

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Welcome aswathyp"
Received string:    ""
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - dialog "Log in" [ref=e2]:
    - document [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]:
          - heading "Log in" [level=5] [ref=e6]
          - button "Close" [ref=e7] [cursor=pointer]: ×
        - generic [ref=e9]:
          - generic [ref=e10]:
            - generic [ref=e11]: "Username:"
            - textbox [ref=e12]: aswathyp
          - generic [ref=e13]:
            - generic [ref=e14]: "Password:"
            - textbox [ref=e15]: "123"
        - generic [ref=e17]:
          - button "Close" [ref=e18]
          - button "Log in" [active] [ref=e19]
  - text:             
  - navigation [ref=e20]:
    - link "PRODUCT STORE" [ref=e21] [cursor=pointer]:
      - /url: index.html
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "Home (current)" [ref=e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=e27]: (current)
      - listitem [ref=e28]:
        - link "Contact" [ref=e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e30]:
        - link "About us" [ref=e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=e32]:
        - link "Cart" [ref=e33] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=e34]:
        - link "Log in" [ref=e35] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=e36]:
        - link "Sign up" [ref=e37] [cursor=pointer]:
          - /url: "#"
    - generic [ref=e39]:
      - list [ref=e40]:
        - listitem [ref=e41] [cursor=pointer]
        - listitem [ref=e42] [cursor=pointer]
        - listitem [ref=e43] [cursor=pointer]
      - img "First slide" [ref=e46]
      - button "Previous" [ref=e47] [cursor=pointer]
      - button "Next" [ref=e50] [cursor=pointer]
  - generic [ref=e54]:
    - generic [ref=e56]:
      - link "CATEGORIES" [ref=e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=e60] [cursor=pointer]:
        - /url: "#"
    - list [ref=e63]:
      - listitem [ref=e64]:
        - button "Previous" [ref=e65]
      - listitem [ref=e66]:
        - button "Next" [ref=e67] [cursor=pointer]
  - generic [ref=e69]:
    - generic [ref=e72]:
      - heading "About Us" [level=4] [ref=e73]
      - paragraph [ref=e74]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e77]:
      - heading "Get in Touch" [level=4] [ref=e78]
      - paragraph [ref=e79]: "Address: 2390 El Camino Real"
      - paragraph [ref=e80]: "Phone: +440 123456"
      - paragraph [ref=e81]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e85]
  - contentinfo [ref=e87]:
    - paragraph [ref=e88]: Copyright © Product Store
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('Sign Up Success', async ({page})=>{
  4  | 
  5  |     await page.goto("https://demoblaze.com/index.html")
  6  | 
  7  |     await page.waitForTimeout(1000)
  8  | 
  9  |     const signupLink = page.locator('#signin2')
  10 |     await signupLink.click()
  11 | 
  12 |     const usernameField = page.locator('#sign-username')
  13 |     await usernameField.fill("aswathydfd")
  14 | 
  15 |     const passwordField = page.locator('#sign-password')
  16 |     await passwordField.fill("123")
  17 | 
  18 |     await page.waitForTimeout(2000)
  19 | 
  20 |     const signupBtn = page.getByRole('button',{name:'Sign up'})
  21 |     
  22 |     await page.waitForTimeout(2000)
  23 | 
  24 |     page.on('dialog', async dialog=>{
  25 |     console.log(dialog.type());
  26 |     console.log(dialog.message());
  27 |     const signupMsg = dialog.message()
  28 |     expect(signupMsg).toBe("Sign up successful.")
  29 |     await dialog.accept();
  30 | })
  31 | 
  32 | await signupBtn.click()
  33 | 
  34 | await page.waitForTimeout(1000)
  35 | 
  36 | })
  37 | 
  38 | test('Sign Up Close', async ({page})=>{
  39 | 
  40 |     await page.goto("https://demoblaze.com/index.html")
  41 | 
  42 |     await page.waitForTimeout(1000)
  43 | 
  44 |     const signupLink = page.locator('#signin2')
  45 |     await signupLink.click()
  46 | 
  47 |     const usernameField = page.locator('#sign-username')
  48 |     await usernameField.fill("aswathydfd")
  49 | 
  50 |     const passwordField = page.locator('#sign-password')
  51 |     await passwordField.fill("123")
  52 | 
  53 |     await page.waitForTimeout(2000)
  54 | 
  55 |     const closeBtn = page.getByRole('button',{name:'Close'})
  56 |     await closeBtn.nth(0).click()
  57 | 
  58 |     await page.waitForTimeout(1000)
  59 | 
  60 | })
  61 | 
  62 | test.only ('Login Success',async({page})=>{
  63 | 
  64 |     await page.goto("https://demoblaze.com/index.html")
  65 |     const loginLink = page.locator('#login2')
  66 |     await loginLink.click()
  67 | 
  68 |     const usernameField = page.locator('#loginusername')
  69 |     await usernameField.fill('aswathyp')
  70 | 
  71 |     const passwordField = page.locator('#loginpassword')
  72 |     await passwordField.fill('123')
  73 | 
  74 |     const loginBtn = page.getByRole('button',{name:'Log in'})
  75 |     await loginBtn.click()
  76 | 
  77 |     const loggedInUser = page.locator('#nameofuser')
  78 |     const welcomeMsg = await loggedInUser.textContent()
> 79 |     expect (welcomeMsg).toContain('Welcome aswathyp')
     |                         ^ Error: expect(received).toContain(expected) // indexOf
  80 | })
```