# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblazePOM.spec.js >> Demoblaze Test 001
- Location: tests\demoblazePOM.spec.js:10:1

# Error details

```
ReferenceError: page is not defined
```

# Page snapshot

```yaml
- generic [ref=f7e1]:
  - dialog "Log in" [ref=f7e2]:
    - document [ref=f7e3]:
      - generic [ref=f7e4]:
        - generic [ref=f7e5]:
          - heading "Log in" [level=5] [ref=f7e6]
          - button "Close" [ref=f7e7] [cursor=pointer]: ×
        - generic [ref=f7e9]:
          - generic [ref=f7e10]:
            - generic [ref=f7e11]: "Username:"
            - textbox [ref=f7e12]: aswathysmdhjshd
          - generic [ref=f7e13]:
            - generic [ref=f7e14]: "Password:"
            - textbox [ref=f7e15]: "876"
        - generic [ref=f7e17]:
          - button "Close" [ref=f7e18]
          - button "Log in" [active] [ref=f7e19]
  - text:             
  - navigation [ref=f7e20]:
    - link "PRODUCT STORE" [ref=f7e21] [cursor=pointer]:
      - /url: index.html
    - list [ref=f7e24]:
      - listitem [ref=f7e25]:
        - link "Home (current)" [ref=f7e26] [cursor=pointer]:
          - /url: index.html
          - text: Home
          - generic [ref=f7e27]: (current)
      - listitem [ref=f7e28]:
        - link "Contact" [ref=f7e29] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f7e30]:
        - link "About us" [ref=f7e31] [cursor=pointer]:
          - /url: "#"
      - listitem [ref=f7e32]:
        - link "Cart" [ref=f7e33] [cursor=pointer]:
          - /url: cart.html
      - listitem [ref=f7e34]:
        - link "Log in" [ref=f7e35] [cursor=pointer]:
          - /url: "#"
      - listitem
      - listitem
      - listitem [ref=f7e36]:
        - link "Sign up" [ref=f7e37] [cursor=pointer]:
          - /url: "#"
    - generic [ref=f7e39]:
      - list [ref=f7e40]:
        - listitem [ref=f7e41] [cursor=pointer]
        - listitem [ref=f7e42] [cursor=pointer]
        - listitem [ref=f7e43] [cursor=pointer]
      - img "First slide" [ref=f7e46]
      - button "Previous" [ref=f7e47] [cursor=pointer]
      - button "Next" [ref=f7e50] [cursor=pointer]
  - generic [ref=f7e54]:
    - generic [ref=f7e56]:
      - link "CATEGORIES" [ref=f7e57] [cursor=pointer]:
        - /url: ""
      - link "Phones" [ref=f7e58] [cursor=pointer]:
        - /url: "#"
      - link "Laptops" [ref=f7e59] [cursor=pointer]:
        - /url: "#"
      - link "Monitors" [ref=f7e60] [cursor=pointer]:
        - /url: "#"
    - generic [ref=f7e61]:
      - generic [ref=f7e62]:
        - generic [ref=f7e64]:
          - link [ref=f7e65] [cursor=pointer]:
            - /url: prod.html?idp_=1
          - generic [ref=f7e66]:
            - heading [level=4] [ref=f7e67]:
              - link "Samsung galaxy s6" [ref=f7e68] [cursor=pointer]:
                - /url: prod.html?idp_=1
            - heading "$360" [level=5] [ref=f7e69]
            - paragraph [ref=f7e70]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
        - generic [ref=f7e72]:
          - link [ref=f7e73] [cursor=pointer]:
            - /url: prod.html?idp_=2
          - generic [ref=f7e74]:
            - heading [level=4] [ref=f7e75]:
              - link "Nokia lumia 1520" [ref=f7e76] [cursor=pointer]:
                - /url: prod.html?idp_=2
            - heading "$820" [level=5] [ref=f7e77]
            - paragraph [ref=f7e78]: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
        - generic [ref=f7e80]:
          - link [ref=f7e81] [cursor=pointer]:
            - /url: prod.html?idp_=3
          - generic [ref=f7e82]:
            - heading [level=4] [ref=f7e83]:
              - link "Nexus 6" [ref=f7e84] [cursor=pointer]:
                - /url: prod.html?idp_=3
            - heading "$650" [level=5] [ref=f7e85]
            - paragraph [ref=f7e86]: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
        - generic [ref=f7e88]:
          - link [ref=f7e89] [cursor=pointer]:
            - /url: prod.html?idp_=4
          - generic [ref=f7e90]:
            - heading [level=4] [ref=f7e91]:
              - link "Samsung galaxy s7" [ref=f7e92] [cursor=pointer]:
                - /url: prod.html?idp_=4
            - heading "$800" [level=5] [ref=f7e93]
            - paragraph [ref=f7e94]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
        - generic [ref=f7e96]:
          - link [ref=f7e97] [cursor=pointer]:
            - /url: prod.html?idp_=5
          - generic [ref=f7e98]:
            - heading [level=4] [ref=f7e99]:
              - link "Iphone 6 32gb" [ref=f7e100] [cursor=pointer]:
                - /url: prod.html?idp_=5
            - heading "$790" [level=5] [ref=f7e101]
            - paragraph [ref=f7e102]: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
        - generic [ref=f7e104]:
          - link [ref=f7e105] [cursor=pointer]:
            - /url: prod.html?idp_=6
          - generic [ref=f7e106]:
            - heading [level=4] [ref=f7e107]:
              - link "Sony xperia z5" [ref=f7e108] [cursor=pointer]:
                - /url: prod.html?idp_=6
            - heading "$320" [level=5] [ref=f7e109]
            - paragraph [ref=f7e110]: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
        - generic [ref=f7e112]:
          - link [ref=f7e113] [cursor=pointer]:
            - /url: prod.html?idp_=7
          - generic [ref=f7e114]:
            - heading [level=4] [ref=f7e115]:
              - link "HTC One M9" [ref=f7e116] [cursor=pointer]:
                - /url: prod.html?idp_=7
            - heading "$700" [level=5] [ref=f7e117]
            - paragraph [ref=f7e118]: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
        - generic [ref=f7e120]:
          - link [ref=f7e121] [cursor=pointer]:
            - /url: prod.html?idp_=8
          - generic [ref=f7e122]:
            - heading [level=4] [ref=f7e123]:
              - link "Sony vaio i5" [ref=f7e124] [cursor=pointer]:
                - /url: prod.html?idp_=8
            - heading "$790" [level=5] [ref=f7e125]
            - paragraph [ref=f7e126]: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
        - generic [ref=f7e128]:
          - link [ref=f7e129] [cursor=pointer]:
            - /url: prod.html?idp_=9
          - generic [ref=f7e130]:
            - heading [level=4] [ref=f7e131]:
              - link "Sony vaio i7" [ref=f7e132] [cursor=pointer]:
                - /url: prod.html?idp_=9
            - heading "$790" [level=5] [ref=f7e133]
            - paragraph [ref=f7e134]: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
      - list [ref=f7e136]:
        - listitem [ref=f7e137]:
          - button "Previous" [ref=f7e138]
        - listitem [ref=f7e139]:
          - button "Next" [ref=f7e140] [cursor=pointer]
  - generic [ref=f7e142]:
    - generic [ref=f7e145]:
      - heading "About Us" [level=4] [ref=f7e146]
      - paragraph [ref=f7e147]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f7e150]:
      - heading "Get in Touch" [level=4] [ref=f7e151]
      - paragraph [ref=f7e152]: "Address: 2390 El Camino Real"
      - paragraph [ref=f7e153]: "Phone: +440 123456"
      - paragraph [ref=f7e154]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f7e158]
  - contentinfo [ref=f7e160]:
    - paragraph [ref=f7e161]: Copyright © Product Store
```

# Test source

```ts
  1   | import {expect} from "@playwright/test"
  2   | export class HomePageDB{
  3   | 
  4   |     constructor(page)
  5   |     {   
  6   |         this.page = page
  7   |         this.loginLink = page.locator('#login2')
  8   |         this.usernameField = page.locator('#loginusername')
  9   |         this.passwordField = page.locator('#loginpassword')
  10  |         this.loginBtn = page.getByRole('button',{name:'Log in'})
  11  |         this.productCard = page.locator('.hrefch')
  12  |         this.productLink = page.locator('.hrefch')
  13  |         this.productName = page.locator('.name')
  14  |         this.addToCartBtn = page.locator('.btn.btn-success.btn-lg')
  15  |     }
  16  | 
  17  |     async addProductToCart()
  18  |     {
> 19  |        await page.goto("https://demoblaze.com/index.html")
      |        ^ ReferenceError: page is not defined
  20  |         await this.loginLink.click()
  21  | 
  22  |     await this.usernameField.fill('aswathyp')
  23  | 
  24  |     await this.passwordField.fill('123')
  25  | 
  26  |     const loginDialogPromise = this.page.waitForEvent('dialog', {timeout:3000})
  27  |     .catch(() => null)
  28  | 
  29  |     await this.loginBtn.click()
  30  | 
  31  |     const loginDialog = await loginDialogPromise
  32  | 
  33  | if(loginDialog)
  34  | {
  35  |     console.log("Login error:", loginDialog.message())
  36  |     await loginDialog.accept()
  37  | }
  38  | else
  39  | {
  40  |     await expect(this.page.locator('#nameofuser'))
  41  |         .toContainText('Welcome aswathyp')
  42  | 
  43  |     console.log("Login successful")
  44  | }
  45  | 
  46  |     const myProduct = "HTC One M9"
  47  | 
  48  | let productFound = false;
  49  | 
  50  | for (let pageNo = 1; pageNo <= 2; pageNo++)
  51  | {
  52  |     await this.productCard.first().waitFor({state:"visible"})
  53  | 
  54  |     // count products
  55  |     const productCount = await this.productCard.count()
  56  |     console.log("Product count:", productCount)
  57  | 
  58  |     // search for product
  59  |     for(let i=0; i<productCount; i++)
  60  |     {
  61  |         const currentProduct = await this.productCard.nth(i).textContent()
  62  | 
  63  |         if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
  64  |         {
  65  |             console.log("Product found:", currentProduct)
  66  | 
  67  |             await this.productCard.nth(i).click()
  68  | 
  69  |             await this.page.waitForTimeout(2000)
  70  | 
  71  |             productFound = true;
  72  |             break;
  73  |         }
  74  |     }
  75  | 
  76  |     if(productFound)
  77  |     {
  78  |         break;
  79  |     }
  80  | 
  81  |     // Navigate to second page
  82  | if(pageNo < 2)
  83  | {
  84  |     const firstProduct = await this.productCard.first().textContent()
  85  | 
  86  |     await this.page.locator('#next2').click()
  87  | 
  88  |     // Wait for the first page products to disappear
  89  |     await expect(this.productCard.first()).not.toHaveText(firstProduct)
  90  | 
  91  |     // Wait until products are loaded again
  92  |     await this.productCard.first().waitFor({state:"visible"})
  93  | 
  94  |     console.log("Products on next page:",
  95  |         await this.productCard.allTextContents())
  96  | }
  97  | }
  98  | 
  99  | if(!productFound)
  100 | {
  101 |     throw new Error("Product not found in both pages")
  102 | }
  103 | 
  104 |     //check product is in the cart
  105 |     await expect(this.productName).toHaveText(myProduct);
  106 |     //click the 'Add to cart' link
  107 |     //click the OK button in the alert
  108 |     const dialogPromise = this.page.waitForEvent('dialog')
  109 | 
  110 |     await this.addToCartBtn.click();
  111 |     const dialog = await dialogPromise;
  112 |     console.log("Cart message:", dialog.message());
  113 |     expect(dialog.message()).toBe("Product added.");
  114 |     await this.page.waitForTimeout(2000)
  115 |     await dialog.accept();
  116 | }
  117 | }
```