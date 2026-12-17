import {test,expect} from '@playwright/test'

test('Sign Up Success', async ({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    await page.waitForTimeout(1000);

    const signupLink = page.locator('#signin2')
    await signupLink.click();

    const usernameField = page.locator('#sign-username')
    await usernameField.fill("aswathydarshan27");

    const passwordField = page.locator('#sign-password')
    await passwordField.fill("123");

    const dialogPromise = page.waitForEvent('dialog');

    const signupBtn = page.getByRole('button',{name:'Sign up'})
    await signupBtn.click();

    const dialog = await dialogPromise;

    console.log("Signup alert:", dialog.message());

    expect(dialog.message()).toBe("Sign up successful.");
    await page.waitForTimeout(1000)

    await dialog.accept();
})

test('Sign Up Close', async ({page})=>{

    await page.goto("https://demoblaze.com/index.html")

    await page.waitForTimeout(1000)

    const signupLink = page.locator('#signin2')
    await signupLink.click()

    const usernameField = page.locator('#sign-username')
    await usernameField.fill("aswathydfd")

    const passwordField = page.locator('#sign-password')
    await passwordField.fill("123")

    await page.waitForTimeout(2000)

    const closeBtn = page.getByRole('button',{name:'Close'})
    await closeBtn.nth(0).click()
    console.log("Sign up modal closed")

    await page.waitForTimeout(1000)

})

test ('Login Success',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click()

    const loggedInUser = page.locator('#nameofuser')
    await expect (loggedInUser).toHaveText('Welcome aswathyp')
    console.log("Logged in successfully")

})

test('Login Fail - invalid username and valid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathypsdjskdjs');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and valid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test('Login Fail - valid username and invalid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathy123');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('1235666');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with valid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("Wrong password.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test('Login Fail - invalid username and invalid password',async({page})=>{

    await page.goto("https://demoblaze.com/index.html");

    const loginLink = page.locator('#login2')
    await loginLink.click();

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathy123sd');

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('1235666');

    const dialogPromise = page.waitForEvent('dialog');

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click();

    const dialog = await dialogPromise;

    console.log("Alert with invalid username and invalid pwd:", dialog.message());

    expect(dialog.message()).toBe("User does not exist.");
    await page.waitForTimeout(1000)
    await dialog.accept();
})

test.only('Select product and add to cart',async({page})=>{

    await page.goto("https://demoblaze.com/index.html")
    const loginLink = page.locator('#login2')
    await loginLink.click()

    const usernameField = page.locator('#loginusername')
    await usernameField.fill('aswathyp')

    const passwordField = page.locator('#loginpassword')
    await passwordField.fill('123')

    const loginBtn = page.getByRole('button', {name:'Log in'})

    const loginDialogPromise = page.waitForEvent('dialog', {timeout:3000})
    .catch(() => null)

    await loginBtn.click()

    const loginDialog = await loginDialogPromise

if(loginDialog)
{
    console.log("Login error:", loginDialog.message())
    await loginDialog.accept()
}
else
{
    await expect(page.locator('#nameofuser'))
        .toContainText('Welcome aswathyp')

    console.log("Login successful")
}

    const productCard = page.locator('.hrefch')
    const myProduct = "HTC One M9"

let productFound = false;

for (let pageNo = 1; pageNo <= 2; pageNo++)
{
    await productCard.first().waitFor({state:"visible"})

    // count products
    const productCount = await productCard.count()
    console.log("Product count:", productCount)

    // search for product
    for(let i=0; i<productCount; i++)
    {
        const currentProduct = await productCard.nth(i).textContent()

        if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
        {
            console.log("Product found:", currentProduct)

            await productCard.nth(i).click()

            await page.waitForTimeout(2000)

            productFound = true;
            break;
        }
    }

    if(productFound)
    {
        break;
    }

    // Navigate to second page
if(pageNo < 2)
{
    const firstProduct = await productCard.first().textContent()

    await page.locator('#next2').click()

    // Wait for the first page products to disappear
    await expect(productCard.first()).not.toHaveText(firstProduct)

    // Wait until products are loaded again
    await productCard.first().waitFor({state:"visible"})

    console.log("Products on next page:",
        await productCard.allTextContents())
}
}

if(!productFound)
{
    throw new Error("Product not found in both pages")
}

    //check product is in the cart
    const productName = page.locator('.name')
    await expect(productName).toHaveText(myProduct);
    //click the 'Add to cart' link
    //click the OK button in the alert
    const dialogPromise = page.waitForEvent('dialog')

    const addToCartBtn = page.locator('.btn.btn-success.btn-lg')
    await addToCartBtn.click();
    const dialog = await dialogPromise;
    console.log("Cart message:", dialog.message());
    expect(dialog.message()).toBe("Product added.");
    await page.waitForTimeout(2000)
    await dialog.accept();

})