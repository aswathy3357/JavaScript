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

    const loginBtn = page.getByRole('button',{name:'Log in'})
    await loginBtn.click()

    const productCard = page.locator('.hrefch')
    await productCard.first().waitFor({state:"visible"})
    //count products
    const productCount = await productCard.count()
    console.log(productCount)

    //add product to cart
    const myProduct = "Samsung galaxy s7"

    for(let i=0;i<productCount;i++)
    {
        const currentProduct = await productCard.nth(i).textContent()
        if (myProduct==currentProduct)
        {
            console.log(currentProduct)
            const productLink = page.locator('.hrefch')
            await productLink.nth(i).click()
            await page.waitForTimeout(2000)
            break;
        }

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