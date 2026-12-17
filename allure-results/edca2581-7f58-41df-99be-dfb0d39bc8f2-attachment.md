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
- generic [ref=f4e1]:
  - dialog "Log in" [ref=f4e2]:
    - document [ref=f4e3]:
      - generic [ref=f4e4]:
        - generic [ref=f4e5]:
          - heading "Log in" [level=5] [ref=f4e6]
          - button "Close" [ref=f4e7] [cursor=pointer]: ×
        - generic [ref=f4e9]:
          - generic [ref=f4e10]:
            - generic [ref=f4e11]: "Username:"
            - textbox [ref=f4e12]: aswathysmdhjshd
          - generic [ref=f4e13]:
            - generic [ref=f4e14]: "Password:"
            - textbox [ref=f4e15]: "123"
        - generic [ref=f4e17]:
          - button "Close" [ref=f4e18]
          - button "Log in" [active] [ref=f4e19]
  - text:             
  - navigation [ref=f4e20]:
    - link "PRODUCT STORE" [ref=f4e21] [cursor=pointer]:
      - /url: index.html
    - list [ref=f4e24]:
      - listitem [ref=f4e25]:
        - link "Home (current)" [ref=f4e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=f4e27]: (current)
      - listitem [ref=f4e28]:
        - link "Contact" [ref=f4e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f4e30]:
        - link "About us" [ref=f4e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f4e32]:
        - link "Cart" [ref=f4e33] [cursor=pointer]:
          - /url: cart.html
      - listitem
      - listitem [ref=f4e34]:
        - link "Log out" [ref=f4e35] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f4e36]:
        - link "Welcome aswathyp" [ref=f4e37] [cursor=pointer]:
          - /url: "#"
      - listitem
    - generic [ref=f4e39]:
      - list [ref=f4e40]:
        - listitem [ref=f4e41] [cursor=pointer]
        - listitem [ref=f4e42] [cursor=pointer]
        - listitem [ref=f4e43] [cursor=pointer]
      - img "First slide" [ref=f4e46]
      - button "Previous" [ref=f4e47] [cursor=pointer]
      - button "Next" [ref=f4e50] [cursor=pointer]
  - generic [ref=f4e54]:
    - generic [ref=f4e56]:
      - link "CATEGORIES" [ref=f4e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=f4e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=f4e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=f4e60] [cursor=pointer]:
        - /url: "#"
    - generic [ref=f4e61]:
      - generic [ref=f4e62]:
        - generic [ref=f4e64]:
          - link [ref=f4e65] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=f4e66]:
            - heading [level=4] [ref=f4e67]:
              - link "Samsung galaxy s6" [ref=f4e68] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=f4e69]
            - paragraph [ref=f4e70]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=f4e72]:
          - link [ref=f4e73] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=f4e74]:
            - heading [level=4] [ref=f4e75]:
              - link "Nokia lumia 1520" [ref=f4e76] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=f4e77]
            - paragraph [ref=f4e78]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=f4e80]:
          - link [ref=f4e81] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=f4e82]:
            - heading [level=4] [ref=f4e83]:
              - link "Nexus 6" [ref=f4e84] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=f4e85]
            - paragraph [ref=f4e86]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=f4e88]:
          - link [ref=f4e89] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=f4e90]:
            - heading [level=4] [ref=f4e91]:
              - link "Samsung galaxy s7" [ref=f4e92] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=f4e93]
            - paragraph [ref=f4e94]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=f4e96]:
          - link [ref=f4e97] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=f4e98]:
            - heading [level=4] [ref=f4e99]:
              - link "Iphone 6 32gb" [ref=f4e100] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=f4e101]
            - paragraph [ref=f4e102]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=f4e104]:
          - link [ref=f4e105] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=f4e106]:
            - heading [level=4] [ref=f4e107]:
              - link "Sony xperia z5" [ref=f4e108] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=f4e109]
            - paragraph [ref=f4e110]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=f4e112]:
          - link [ref=f4e113] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=f4e114]:
            - heading [level=4] [ref=f4e115]:
              - link "HTC One M9" [ref=f4e116] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=f4e117]
            - paragraph [ref=f4e118]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=f4e120]:
          - link [ref=f4e121] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=f4e122]:
            - heading [level=4] [ref=f4e123]:
              - link "Sony vaio i5" [ref=f4e124] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=f4e125]
            - paragraph [ref=f4e126]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=f4e128]:
          - link [ref=f4e129] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=f4e130]:
            - heading [level=4] [ref=f4e131]:
              - link "Sony vaio i7" [ref=f4e132] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=f4e133]
            - paragraph [ref=f4e134]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=f4e136]:
        - listitem [ref=f4e137]:
          - button "Previous" [ref=f4e138]
        - listitem [ref=f4e139]:
          - button "Next" [ref=f4e140] [cursor=pointer]
  - generic [ref=f4e142]:
    - generic [ref=f4e145]:
      - heading "About Us" [level=4] [ref=f4e146]
      - paragraph [ref=f4e147]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f4e150]:
      - heading "Get in Touch" [level=4] [ref=f4e151]
      - paragraph [ref=f4e152]: "Address: 2390 El Camino Real"
      - paragraph [ref=f4e153]: "Phone: +440 123456"
      - paragraph [ref=f4e154]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f4e158]
  - contentinfo [ref=f4e160]:
    - paragraph [ref=f4e161]: Copyright © Product Store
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
  13 | 
  14 |     }
  15 | 
  16 |     async validateValidCredentials(validUsername,validPwd)
  17 |       {
  18 |         await this.page.goto("https://demoblaze.com/index.html")
  19 |         await this.loginLink.click()
  20 | 
  21 |         await this.usernameField.fill(validUsername)
  22 | 
  23 |         await this.passwordField.fill(validPwd)
  24 | 
  25 |         await this.loginBtn.click()
  26 | 
  27 |         await expect (this.loggedInUser).toHaveText('Welcome aswathyp')
  28 |       }
  29 | 
  30 |       async validateInvalidUsernameAndValidPwd(invalidUsername,validPwd)
  31 |       {
  32 |            await this.page.goto("https://demoblaze.com/index.html")
  33 |   
  34 |     await this.loginLink.click()
  35 | 
  36 |     await this.page.waitForTimeout(1000)
  37 | 
  38 |     await this.usernameField.fill(invalidUsername)
  39 | 
  40 |     await this.passwordField.fill(validPwd)
  41 | 
  42 |     await this.page.waitForTimeout(1000)
  43 | 
  44 |     this.page.on('dialog', async dialog=>{
  45 |     console.log(dialog.type());
  46 |     console.log(dialog.message());
  47 |     const loginMsg = dialog.message()
  48 |     expect(loginMsg).toBe("User does not exist.")
  49 |     await this.page.waitForTimeout(1000)
  50 |     await dialog.accept();
  51 | })
  52 | 
  53 | 
  54 | await this.loginBtn.click()
  55 | 
> 56 | await this.page.waitForTimeout(2000)
     |                 ^ Error: page.waitForTimeout: Test ended.
  57 | 
  58 | await this.closeBtn.nth(1).click()
  59 | 
  60 | await this.page.waitForTimeout(1000)
  61 | 
  62 |       }
  63 | 
  64 | }
  65 | 
```