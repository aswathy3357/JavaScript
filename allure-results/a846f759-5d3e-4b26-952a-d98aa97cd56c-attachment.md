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
Received: "User does not exist."
```

```
Error: page.waitForTimeout: Test ended.
```

# Page snapshot

```yaml
- generic [ref=f5e1]:
  - dialog "Log in" [ref=f5e2]:
    - document [ref=f5e3]:
      - generic [ref=f5e4]:
        - generic [ref=f5e5]:
          - heading "Log in" [level=5] [ref=f5e6]
          - button "Close" [ref=f5e7] [cursor=pointer]: ×
        - generic [ref=f5e9]:
          - generic [ref=f5e10]:
            - generic [ref=f5e11]: "Username:"
            - textbox [ref=f5e12]: aswathysmdhjshd
          - generic [ref=f5e13]:
            - generic [ref=f5e14]: "Password:"
            - textbox [ref=f5e15]: "123"
        - generic [ref=f5e17]:
          - button "Close" [ref=f5e18]
          - button "Log in" [active] [ref=f5e19]
  - text:             
  - navigation [ref=f5e20]:
    - link "PRODUCT STORE" [ref=f5e21] [cursor=pointer]:
      - /url: index.html
    - list [ref=f5e24]:
      - listitem [ref=f5e25]:
        - link "Home (current)" [ref=f5e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=f5e27]: (current)
      - listitem [ref=f5e28]:
        - link "Contact" [ref=f5e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e30]:
        - link "About us" [ref=f5e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f5e32]:
        - link "Cart" [ref=f5e33] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=f5e34]:
        - link "Log in" [ref=f5e35] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=f5e36]:
        - link "Sign up" [ref=f5e37] [cursor=pointer]:
          - /url: "#"
    - generic [ref=f5e39]:
      - list [ref=f5e40]:
        - listitem [ref=f5e41] [cursor=pointer]
        - listitem [ref=f5e42] [cursor=pointer]
        - listitem [ref=f5e43] [cursor=pointer]
      - img "First slide" [ref=f5e46]
      - button "Previous" [ref=f5e47] [cursor=pointer]
      - button "Next" [ref=f5e50] [cursor=pointer]
  - generic [ref=f5e54]:
    - generic [ref=f5e56]:
      - link "CATEGORIES" [ref=f5e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=f5e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=f5e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=f5e60] [cursor=pointer]:
        - /url: "#"
    - generic [ref=f5e61]:
      - generic [ref=f5e62]:
        - generic [ref=f5e64]:
          - link [ref=f5e65] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=f5e66]:
            - heading [level=4] [ref=f5e67]:
              - link "Samsung galaxy s6" [ref=f5e68] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=f5e69]
            - paragraph [ref=f5e70]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=f5e72]:
          - link [ref=f5e73] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=f5e74]:
            - heading [level=4] [ref=f5e75]:
              - link "Nokia lumia 1520" [ref=f5e76] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=f5e77]
            - paragraph [ref=f5e78]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=f5e80]:
          - link [ref=f5e81] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=f5e82]:
            - heading [level=4] [ref=f5e83]:
              - link "Nexus 6" [ref=f5e84] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=f5e85]
            - paragraph [ref=f5e86]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=f5e88]:
          - link [ref=f5e89] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=f5e90]:
            - heading [level=4] [ref=f5e91]:
              - link "Samsung galaxy s7" [ref=f5e92] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=f5e93]
            - paragraph [ref=f5e94]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=f5e96]:
          - link [ref=f5e97] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=f5e98]:
            - heading [level=4] [ref=f5e99]:
              - link "Iphone 6 32gb" [ref=f5e100] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=f5e101]
            - paragraph [ref=f5e102]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=f5e104]:
          - link [ref=f5e105] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=f5e106]:
            - heading [level=4] [ref=f5e107]:
              - link "Sony xperia z5" [ref=f5e108] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=f5e109]
            - paragraph [ref=f5e110]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=f5e112]:
          - link [ref=f5e113] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=f5e114]:
            - heading [level=4] [ref=f5e115]:
              - link "HTC One M9" [ref=f5e116] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=f5e117]
            - paragraph [ref=f5e118]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=f5e120]:
          - link [ref=f5e121] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=f5e122]:
            - heading [level=4] [ref=f5e123]:
              - link "Sony vaio i5" [ref=f5e124] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=f5e125]
            - paragraph [ref=f5e126]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=f5e128]:
          - link [ref=f5e129] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=f5e130]:
            - heading [level=4] [ref=f5e131]:
              - link "Sony vaio i7" [ref=f5e132] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=f5e133]
            - paragraph [ref=f5e134]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=f5e136]:
        - listitem [ref=f5e137]:
          - button "Previous" [ref=f5e138]
        - listitem [ref=f5e139]:
          - button "Next" [ref=f5e140] [cursor=pointer]
  - generic [ref=f5e142]:
    - generic [ref=f5e145]:
      - heading "About Us" [level=4] [ref=f5e146]
      - paragraph [ref=f5e147]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f5e150]:
      - heading "Get in Touch" [level=4] [ref=f5e151]
      - paragraph [ref=f5e152]: "Address: 2390 El Camino Real"
      - paragraph [ref=f5e153]: "Phone: +440 123456"
      - paragraph [ref=f5e154]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f5e158]
  - contentinfo [ref=f5e160]:
    - paragraph [ref=f5e161]: Copyright © Product Store
```

# Test source

```ts
  1  | import {expect} from "@playwright/test"
  2  | export class LoginPageDB{
  3  | 
  4  |     constructor(page)
  5  |     {   
  6  |         this.page = page
  7  |         this.loginLink = page.locator('#login2')
  8  |         this.usernameField = page.locator('#loginusername')
  9  |         this.passwordField = page.locator('#loginpassword')
  10 |         this.loginBtn = page.getByRole('button',{name:'Log in'})
  11 |         this.loggedInUser = page.locator('#nameofuser')
  12 |         this.closeBtn = page.getByRole('button',{name:'Close'})
  13 |         this.logoutBtn = page.locator('#logout2')
  14 | 
  15 |     }
  16 | 
  17 |     async validateValidCredentials(validUsername,validPwd)
  18 |       {
  19 |         await this.page.goto("https://demoblaze.com/index.html")
  20 |         await this.loginLink.click()
  21 | 
  22 |         await this.usernameField.fill(validUsername)
  23 | 
  24 |         await this.passwordField.fill(validPwd)
  25 | 
  26 |         await this.loginBtn.click()
  27 | 
  28 |         await expect (this.loggedInUser).toHaveText('Welcome aswathyp')
  29 |         await this.logoutBtn.click()
  30 | 
  31 |       }
  32 | 
  33 | async validateInvalidUsernameAndValidPwd(invalidUsername, validPwd)
  34 | {
  35 |      console.log("Invalid login function started");
  36 | 
  37 |     await this.page.goto("https://demoblaze.com/index.html");
  38 | 
  39 |     await this.loginLink.click();
  40 | 
  41 |     await this.usernameField.fill(invalidUsername);
  42 |     await this.passwordField.fill(validPwd);
  43 | 
  44 |     // DEBUGGING - ADD THESE LINES
  45 |     console.log("Username:", await this.usernameField.inputValue());
  46 |     console.log("Password:", await this.passwordField.inputValue());
  47 |     console.log("Login button visible:", await this.loginBtn.isVisible());
  48 |     console.log("Login modal visible:", await this.page.locator('#logInModal').isVisible());
  49 | 
  50 |     // DIALOG HANDLER
  51 |     this.page.once('dialog', async dialog => {
  52 |         console.log("Dialog triggered");
  53 |         console.log(dialog.type());
  54 |         console.log(dialog.message());
  55 | 
  56 |         expect(dialog.message()).toBe("User does not exist.");
  57 | 
  58 |         await dialog.accept();
  59 |     });
  60 | 
  61 |     await this.loginBtn.click();
  62 | 
  63 |     console.log("Invalid login button clicked");
  64 | 
> 65 |     await this.page.waitForTimeout(2000);
     |                     ^ Error: page.waitForTimeout: Test ended.
  66 | 
  67 |     console.log("Dialog check completed");
  68 | }
  69 | }
  70 | 
  71 | 
```