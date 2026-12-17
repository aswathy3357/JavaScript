# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Sign Up Complete
- Location: tests\demoblaze.spec.js:3:1

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | 
  3  | test('Sign Up Complete', async ({page})=>{
  4  | 
  5  |     await page.goto("https://demoblaze.com/index.html")
  6  | 
  7  |     await page.waitForTimeout(2000)
  8  | 
  9  |     const signupLink = page.locator('#signin2')
  10 |     await signupLink.click()
  11 | 
  12 |     const usernameField = page.locator('#sign-username')
  13 |     await usernameField.fill("aswathy")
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
> 25 |     await page.waitForTimeout(3000);
     |                ^ Error: page.waitForTimeout: Test ended.
  26 |     console.log(dialog.type());
  27 |     console.log(dialog.message());
  28 |     await dialog.accept();
  29 | })
  30 | 
  31 | await signupBtn.click()
  32 | 
  33 | await page.waitForTimeout(2000)
  34 | 
  35 | })
```