# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Select product and add to cart
- Location: tests\demoblaze.spec.js:160:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Add to cart' })

```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - text:             
  - navigation [ref=f2e2]:
    - generic [ref=f2e3]:
      - link "PRODUCT STORE" [ref=f2e4] [cursor=pointer]:
        - /url: index.html
      - list [ref=f2e7]:
        - listitem [ref=f2e8]:
          - link "Home (current)" [ref=f2e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f2e10]: (current)
        - listitem [ref=f2e11]:
          - link "Contact" [ref=f2e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e13]:
          - link "About us" [ref=f2e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e15]:
          - link "Cart" [ref=f2e16] [cursor=pointer]:
            - /url: cart.html
        - listitem
        - listitem [ref=f2e17]:
          - link "Log out" [ref=f2e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f2e19]:
          - link "Welcome aswathyp" [ref=f2e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f2e22]:
    - generic [ref=f2e25]:
      - list [ref=f2e26]:
        - listitem [ref=f2e27] [cursor=pointer]
        - listitem [ref=f2e28] [cursor=pointer]
        - listitem [ref=f2e29] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
    - generic [ref=f2e32]:
      - heading "Samsung galaxy s7" [level=2] [ref=f2e33]
      - separator [ref=f2e34]
      - heading "$800 *includes tax" [level=3] [ref=f2e35]
      - separator [ref=f2e36]
      - generic [ref=f2e37]:
        - list:
          - listitem
        - generic [ref=f2e39]:
          - strong [ref=f2e40]: Product description
          - paragraph [ref=f2e41]: The Samsung Galaxy S7 is powered by 1.6GHz octa-core it comes with 4GB of RAM. The phone packs 32GB of internal storage that can be expanded up to 200GB via a microSD card.
      - separator [ref=f2e42]
      - link "Add to cart" [ref=f2e45] [cursor=pointer]:
        - /url: "#"
  - generic [ref=f2e47]:
    - generic [ref=f2e50]:
      - heading "About Us" [level=4] [ref=f2e51]
      - paragraph [ref=f2e52]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f2e55]:
      - heading "Get in Touch" [level=4] [ref=f2e56]
      - paragraph [ref=f2e57]: "Address: 2390 El Camino Real"
      - paragraph [ref=f2e58]: "Phone: +440 123456"
      - paragraph [ref=f2e59]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f2e63]
  - contentinfo [ref=f2e65]:
    - paragraph [ref=f2e66]: Copyright © Product Store
```

# Test source

```ts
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
  165 | 
  166 |     const usernameField = page.locator('#loginusername')
  167 |     await usernameField.fill('aswathyp')
  168 | 
  169 |     const passwordField = page.locator('#loginpassword')
  170 |     await passwordField.fill('123')
  171 | 
  172 |     const loginBtn = page.getByRole('button',{name:'Log in'})
  173 |     await loginBtn.click()
  174 | 
  175 |     const productCard = page.locator('.hrefch')
  176 |     await productCard.first().waitFor({state:"visible"})
  177 |     //count products
  178 |     const productCount = await productCard.count()
  179 |     console.log(productCount)
  180 | 
  181 |     //add product to cart
  182 |     const myProduct = "Samsung galaxy s7"
  183 | 
  184 |     for(let i=0;i<productCount;i++)
  185 |     {
  186 |         const currentProduct = await productCard.nth(i).textContent()
  187 |         if (myProduct==currentProduct)
  188 |         {
  189 |             console.log(currentProduct)
  190 |             const productLink = page.locator('.hrefch')
  191 |             await productLink.nth(i).click()
  192 |             await page.waitForTimeout(2000)
  193 |             break;
  194 |         }
  195 | 
  196 |     }
  197 |     const addToCartBtn = page.getByRole('button',{name:'Add to cart'})
> 198 |     await addToCartBtn.click()
      |                        ^ Error: locator.click: Test timeout of 30000ms exceeded.
  199 | 
  200 | })
```