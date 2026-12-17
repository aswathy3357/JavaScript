# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Select product and add to cart
- Location: tests\demoblaze.spec.js:160:6

# Error details

```
Error: expect(locator).not.toHaveText(expected) failed

Locator:  locator('.hrefch').first()
Expected: not "Samsung galaxy s6"
Received: "Samsung galaxy s6"
Timeout:  5000ms

Call log:
  - Expect "not toHaveText" locator('.hrefch').first() with timeout 5000ms
  - waiting for locator('.hrefch').first()
    8 × locator resolved to <a class="hrefch" href="prod.html?idp_=1">Samsung galaxy s6</a>
      - unexpected value "Samsung galaxy s6"

```

```yaml
- link "Samsung galaxy s6":
  - /url: prod.html?idp_=1
```

# Test source

```ts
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
  176 |     const myProduct = "MacBook air"
  177 | 
  178 | let productFound = false;
  179 | 
  180 | for (let pageNo = 1; pageNo <= 2; pageNo++)
  181 | {
  182 |     await productCard.first().waitFor({state:"visible"})
  183 | 
  184 |     // count products
  185 |     const productCount = await productCard.count()
  186 |     console.log("Product count:", productCount)
  187 | 
  188 |     // search for product
  189 |     for(let i=0; i<productCount; i++)
  190 |     {
  191 |         const currentProduct = await productCard.nth(i).textContent()
  192 | 
  193 |         console.log("Checking:", currentProduct.trim())
  194 | 
  195 |         if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
  196 |         {
  197 |             console.log("Product found:", currentProduct)
  198 | 
  199 |             await productCard.nth(i).click()
  200 | 
  201 |             await page.waitForTimeout(2000)
  202 | 
  203 |             productFound = true;
  204 |             break;
  205 |         }
  206 |     }
  207 | 
  208 |     if(productFound)
  209 |     {
  210 |         break;
  211 |     }
  212 | 
  213 |     // Navigate to second page
  214 |     if(pageNo < 2)
  215 |     {
  216 |         const firstProduct = await productCard.first().textContent()
  217 | 
  218 |         await page.locator('#next2').click()
  219 | 
  220 |         // Wait until products change
> 221 |         await expect(productCard.first()).not.toHaveText(firstProduct)
      |                                               ^ Error: expect(locator).not.toHaveText(expected) failed
  222 |     }
  223 | }
  224 | 
  225 | if(!productFound)
  226 | {
  227 |     throw new Error("Product not found in both pages")
  228 | }
  229 | 
  230 |     //check product is in the cart
  231 |     const productName = page.locator('.name')
  232 |     await expect(productName).toHaveText(myProduct);
  233 |     //click the 'Add to cart' link
  234 |     //click the OK button in the alert
  235 |     const dialogPromise = page.waitForEvent('dialog')
  236 | 
  237 |     const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
  238 |     await addToCartBtn.click();
  239 |     const dialog = await dialogPromise;
  240 |     console.log("Cart message:", dialog.message());
  241 |     expect(dialog.message()).toBe("Product added.");
  242 |     await page.waitForTimeout(2000)
  243 |     await dialog.accept();
  244 | 
  245 | })
```