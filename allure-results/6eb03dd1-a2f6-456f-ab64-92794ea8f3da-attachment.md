# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Select product and add to cart
- Location: tests\demoblaze.spec.js:160:6

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('#nameofuser')
Expected substring: "aswathyp"
Received string:    ""
Timeout: 5000ms

Call log:
  - Expect "toContainText" locator('#nameofuser') with timeout 5000ms
  - waiting for locator('#nameofuser')
    13 × locator resolved to <a href="#" id="nameofuser" class="nav-link"></a>
       - unexpected value ""

```

```yaml
- dialog "Log in":
  - document:
    - heading "Log in" [level=5]
    - button "Close"
    - text: "Username:"
    - textbox
    - text: "Password:"
    - textbox
    - button "Close"
    - button "Log in"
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
- link:
  - /url: prod.html?idp_=1
- heading "Samsung galaxy s6" [level=4]:
  - link "Samsung galaxy s6":
    - /url: prod.html?idp_=1
- heading "$360" [level=5]
- paragraph: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
- link:
  - /url: prod.html?idp_=2
- heading "Nokia lumia 1520" [level=4]:
  - link "Nokia lumia 1520":
    - /url: prod.html?idp_=2
- heading "$820" [level=5]
- paragraph: The Nokia Lumia 1520 is powered by 2.2GHz quad-core Qualcomm Snapdragon 800 processor and it comes with 2GB of RAM.
- link:
  - /url: prod.html?idp_=3
- heading "Nexus 6" [level=4]:
  - link "Nexus 6":
    - /url: prod.html?idp_=3
- heading "$650" [level=5]
- paragraph: The Motorola Google Nexus 6 is powered by 2.7GHz quad-core Qualcomm Snapdragon 805 processor and it comes with 3GB of RAM.
- link:
  - /url: prod.html?idp_=4
- heading "Samsung galaxy s7" [level=4]:
  - link "Samsung galaxy s7":
    - /url: prod.html?idp_=4
- heading "$800" [level=5]
- paragraph: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
- link:
  - /url: prod.html?idp_=5
- heading "Iphone 6 32gb" [level=4]:
  - link "Iphone 6 32gb":
    - /url: prod.html?idp_=5
- heading "$790" [level=5]
- paragraph: It comes with 1GB of RAM. The phone packs 16GB of internal storage cannot be expanded. As far as the cameras are concerned, the Apple iPhone 6 packs a 8-megapixel primary camera on the rear and a 1.2-megapixel front shooter for selfies.
- link:
  - /url: prod.html?idp_=6
- heading "Sony xperia z5" [level=4]:
  - link "Sony xperia z5":
    - /url: prod.html?idp_=6
- heading "$320" [level=5]
- paragraph: Sony Xperia Z5 Dual smartphone was launched in September 2015. The phone comes with a 5.20-inch touchscreen display with a resolution of 1080 pixels by 1920 pixels at a PPI of 424 pixels per inch.
- link:
  - /url: prod.html?idp_=7
- heading "HTC One M9" [level=4]:
  - link "HTC One M9":
    - /url: prod.html?idp_=7
- heading "$700" [level=5]
- paragraph: The HTC One M9 is powered by 1.5GHz octa-core Qualcomm Snapdragon 810 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 128GB via a microSD card.
- link:
  - /url: prod.html?idp_=8
- heading "Sony vaio i5" [level=4]:
  - link "Sony vaio i5":
    - /url: prod.html?idp_=8
- heading "$790" [level=5]
- paragraph: Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight.
- link:
  - /url: prod.html?idp_=9
- heading "Sony vaio i7" [level=4]:
  - link "Sony vaio i7":
    - /url: prod.html?idp_=9
- heading "$790" [level=5]
- paragraph: REVIEW Sony is so confident that the VAIO S is a superior ultraportable laptop that the company proudly compares the notebook to Apple's 13-inch MacBook Pro. And in a lot of ways this notebook is better, thanks to a lighter weight, higher-resolution display, more storage space, and a Blu-ray drive.
- list:
  - listitem:
    - button "Previous"
  - listitem:
    - button "Next"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
```

# Test source

```ts
  65  |     await usernameField.fill('aswathyp')
  66  | 
  67  |     const passwordField = page.locator('#loginpassword')
  68  |     await passwordField.fill('123')
  69  | 
  70  |     const loginBtn = page.getByRole('button',{name:'Log in'})
  71  |     await loginBtn.click()
  72  | 
  73  |     const loggedInUser = page.locator('#nameofuser')
  74  |     await expect (loggedInUser).toHaveText('Welcome aswathyp')
  75  |     console.log("Logged in successfully")
  76  | 
  77  | })
  78  | 
  79  | test('Login Fail - invalid username and valid password',async({page})=>{
  80  | 
  81  |     await page.goto("https://demoblaze.com/index.html");
  82  | 
  83  |     const loginLink = page.locator('#login2')
  84  |     await loginLink.click();
  85  | 
  86  |     const usernameField = page.locator('#loginusername')
  87  |     await usernameField.fill('aswathypsdjskdjs');
  88  | 
  89  |     const passwordField = page.locator('#loginpassword')
  90  |     await passwordField.fill('123');
  91  | 
  92  |     const dialogPromise = page.waitForEvent('dialog');
  93  | 
  94  |     const loginBtn = page.getByRole('button',{name:'Log in'})
  95  |     await loginBtn.click();
  96  | 
  97  |     const dialog = await dialogPromise;
  98  | 
  99  |     console.log("Alert with invalid username and valid pwd:", dialog.message());
  100 | 
  101 |     expect(dialog.message()).toBe("User does not exist.");
  102 |     await page.waitForTimeout(1000)
  103 |     await dialog.accept();
  104 | })
  105 | 
  106 | test('Login Fail - valid username and invalid password',async({page})=>{
  107 | 
  108 |     await page.goto("https://demoblaze.com/index.html");
  109 | 
  110 |     const loginLink = page.locator('#login2')
  111 |     await loginLink.click();
  112 | 
  113 |     const usernameField = page.locator('#loginusername')
  114 |     await usernameField.fill('aswathy123');
  115 | 
  116 |     const passwordField = page.locator('#loginpassword')
  117 |     await passwordField.fill('1235666');
  118 | 
  119 |     const dialogPromise = page.waitForEvent('dialog');
  120 | 
  121 |     const loginBtn = page.getByRole('button',{name:'Log in'})
  122 |     await loginBtn.click();
  123 | 
  124 |     const dialog = await dialogPromise;
  125 | 
  126 |     console.log("Alert with valid username and invalid pwd:", dialog.message());
  127 | 
  128 |     expect(dialog.message()).toBe("Wrong password.");
  129 |     await page.waitForTimeout(1000)
  130 |     await dialog.accept();
  131 | })
  132 | 
  133 | test('Login Fail - invalid username and invalid password',async({page})=>{
  134 | 
  135 |     await page.goto("https://demoblaze.com/index.html");
  136 | 
  137 |     const loginLink = page.locator('#login2')
  138 |     await loginLink.click();
  139 | 
  140 |     const usernameField = page.locator('#loginusername')
  141 |     await usernameField.fill('aswathy123sd');
  142 | 
  143 |     const passwordField = page.locator('#loginpassword')
  144 |     await passwordField.fill('1235666');
  145 | 
  146 |     const dialogPromise = page.waitForEvent('dialog');
  147 | 
  148 |     const loginBtn = page.getByRole('button',{name:'Log in'})
  149 |     await loginBtn.click();
  150 | 
  151 |     const dialog = await dialogPromise;
  152 | 
  153 |     console.log("Alert with invalid username and invalid pwd:", dialog.message());
  154 | 
  155 |     expect(dialog.message()).toBe("User does not exist.");
  156 |     await page.waitForTimeout(1000)
  157 |     await dialog.accept();
  158 | })
  159 | 
  160 | test.only('Select product and add to cart',async({page})=>{
  161 | 
  162 |     await page.goto("https://demoblaze.com/index.html")
  163 |     const loginLink = page.locator('#login2')
  164 |     await loginLink.click()
> 165 |     await expect(page.locator('#nameofuser')).toContainText('aswathyp')
      |                                               ^ Error: expect(locator).toContainText(expected) failed
  166 | 
  167 |     const usernameField = page.locator('#loginusername')
  168 |     await usernameField.fill('aswathyp')
  169 | 
  170 |     const passwordField = page.locator('#loginpassword')
  171 |     await passwordField.fill('123')
  172 | 
  173 |     const loginBtn = page.getByRole('button',{name:'Log in'})
  174 |     await loginBtn.click()
  175 | 
  176 |     const productCard = page.locator('.hrefch')
  177 |     const myProduct = "MacBook air"
  178 | 
  179 | let productFound = false;
  180 | 
  181 | for (let pageNo = 1; pageNo <= 2; pageNo++)
  182 | {
  183 |     await productCard.first().waitFor({state:"visible"})
  184 | 
  185 |     // count products
  186 |     const productCount = await productCard.count()
  187 |     console.log("Product count:", productCount)
  188 | 
  189 |     // search for product
  190 |     for(let i=0; i<productCount; i++)
  191 |     {
  192 |         const currentProduct = await productCard.nth(i).textContent()
  193 | 
  194 |         console.log("Checking:", currentProduct.trim())
  195 | 
  196 |         if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
  197 |         {
  198 |             console.log("Product found:", currentProduct)
  199 | 
  200 |             await productCard.nth(i).click()
  201 | 
  202 |             await page.waitForTimeout(2000)
  203 | 
  204 |             productFound = true;
  205 |             break;
  206 |         }
  207 |     }
  208 | 
  209 |     if(productFound)
  210 |     {
  211 |         break;
  212 |     }
  213 | 
  214 |     // Navigate to second page
  215 | if(pageNo < 2)
  216 | {
  217 |     const firstProduct = await productCard.first().textContent()
  218 | 
  219 |     await page.locator('#next2').click()
  220 | 
  221 |     // Wait for the first page products to disappear
  222 |     await expect(productCard.first()).not.toHaveText(firstProduct)
  223 | 
  224 |     // Wait until products are loaded again
  225 |     await productCard.first().waitFor({state:"visible"})
  226 | 
  227 |     console.log("Products on next page:",
  228 |         await productCard.allTextContents())
  229 | }
  230 | }
  231 | 
  232 | if(!productFound)
  233 | {
  234 |     throw new Error("Product not found in both pages")
  235 | }
  236 | 
  237 |     //check product is in the cart
  238 |     const productName = page.locator('.name')
  239 |     await expect(productName).toHaveText(myProduct);
  240 |     //click the 'Add to cart' link
  241 |     //click the OK button in the alert
  242 |     const dialogPromise = page.waitForEvent('dialog')
  243 | 
  244 |     const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
  245 |     await addToCartBtn.click();
  246 |     const dialog = await dialogPromise;
  247 |     console.log("Cart message:", dialog.message());
  248 |     expect(dialog.message()).toBe("Product added.");
  249 |     await page.waitForTimeout(2000)
  250 |     await dialog.accept();
  251 | 
  252 | })
```