# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: demoblaze.spec.js >> Select product and add to cart
- Location: tests\demoblaze.spec.js:160:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Product added"
Received: "Product added."
```

# Test source

```ts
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
  197 | 
  198 |     //check product is in the cart
  199 |     await expect(page.locator('.name')).toHaveText(myProduct);
  200 |     //click the 'Add to cart' link
  201 |     //click the OK button in the alert
  202 |     const dialogPromise = page.waitForEvent('dialog')
  203 | 
  204 |     const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
  205 |     await addToCartBtn.click();
  206 |     const dialog = await dialogPromise;
  207 |     console.log("Cart message:", dialog.message());
> 208 |     expect(dialog.message()).toBe("Product added");
      |                              ^ Error: expect(received).toBe(expected) // Object.is equality
  209 |     await page.waitForTimeout(2000)
  210 |     await dialog.accept();
  211 | 
  212 | })
```