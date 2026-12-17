# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblazePOM.spec.js >> Demoblaze Test 001
- Location: tests\demoblazePOM.spec.js:9:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Sign up successful."
Received: "This user already exist."
```

# Test source

```ts
  1  | import {expect} from "@playwright/test"
  2  | export class SignupPage{
  3  | 
  4  |     constructor(page)
  5  |     {   
  6  |         this.page = page
  7  |         this.signupLink = page.locator('#signin2')
  8  |         this.usernameField = page.locator('#sign-username')
  9  |         this.passwordField = page.locator('#sign-password')
  10 |         this.signupBtn = page.getByRole('button',{name:'Sign up'})
  11 |         this.closeBtn = page.getByRole('button',{name:'Close'})
  12 |     }
  13 | 
  14 |     async signupSuccess(newUsername,newPassword)
  15 |     {
  16 |     
  17 |     await this.page.goto("https://demoblaze.com/index.html");
  18 | 
  19 |     await this.page.waitForTimeout(1000);
  20 | 
  21 |     await this.signupLink.click();
  22 | 
  23 |     await this.usernameField.fill(newUsername);
  24 |     await this.passwordField.fill(newPassword);
  25 | 
  26 |     const dialogPromise = this.page.waitForEvent('dialog');
  27 | 
  28 |     await this.signupBtn.click();
  29 | 
  30 |     const dialog = await dialogPromise;
  31 | 
  32 |     console.log("Signup alert:", dialog.message());
  33 | 
> 34 |     expect(dialog.message()).toBe("Sign up successful.");
     |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  35 | 
  36 |     await dialog.accept();
  37 |     }
  38 | 
  39 | async signupClose(newUsername,newPassword)
  40 | {
  41 |     await this.page.goto("https://demoblaze.com/index.html")
  42 | 
  43 |     await this.page.waitForTimeout(1000)
  44 | 
  45 |     await this.signupLink.click()
  46 |     await this.usernameField.fill(newUsername)
  47 |     await this.passwordField.fill(newPassword)
  48 | 
  49 |     await this.page.waitForTimeout(2000)
  50 |     await this.closeBtn.nth(0).click()
  51 | 
  52 |     await this.page.waitForTimeout(1000)
  53 |     console.log("Sign up modal closed")
  54 | }
  55 | }
  56 | 
```