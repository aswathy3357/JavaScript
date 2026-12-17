# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Sign Up Success
- Location: tests\demoblaze.spec.js:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Sign up successful."
Received: "This user already exist."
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
> 28 |     expect(signupMsg).toBe("Sign up successful.")
     |                       ^ Error: expect(received).toBe(expected) // Object.is equality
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
```