import {test,expect} from '@playwright/test';

test("Login Test",async({page})=>{

    test.setTimeout(50000);
    
    await page.goto("https://www.saucedemo.com")
    const username = page.locator("#user-name") 
    const password = page.locator("#password")
    const loginBtn = page.locator("#login-button")
    const errorMsg = page.locator('[data-test="error"]')

    //wrong password
    await username.fill("standard_user")
    await password.fill("dmknfdkf")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(errorText).toContain("Username and password do not match")
    //await page.waitForTimeout(1000)

    //wrong username
    await page.reload()
    await username.fill("sjhdjshd")
    await password.fill("secret_sauce")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText2 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(errorText2).toContain("Username and password do not match")
    //await page.waitForTimeout(1000)

    //wrong username and password
    await page.reload()
    await username.fill("sjhdjshd")
    await password.fill("jdhjhdwj")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText3 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(errorText3).toContain("Username and password do not match")
    //await page.waitForTimeout(1000)

    //no username
    await page.reload()
    await password.fill("secret_sauce")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText4 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect(errorText4).toContain("Username is required")
    //await page.waitForTimeout(1000)

    //no password
    await page.reload()
    await username.fill("standard_user")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText5 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Password is required")
    await expect(errorText5).toContain("Password is required")
    //await page.waitForTimeout(1000)

    //no username and no password
    await page.reload()
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText6 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect(errorText6).toContain("Username is required")
    //await page.waitForTimeout(1000)

    
    //correct username and password
    await page.reload()
    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await page.waitForTimeout(1000)
    await loginBtn.click()

    //Logged into inventory page
    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
    console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs")
    //await page.waitForTimeout(2000)
    
    const productCard = page.locator('.inventory_item_name')
    await productCard.first().waitFor({state:"visible"})
    //count products
    const productCount = await productCard.count()
    console.log(productCount)

    //sort options
    const dropdown1 = page.locator('.product_sort_container')

    //A to Z Sort
    await dropdown1.selectOption("az")
    //List down all the products' name
    const productList = await productCard.allTextContents()
    console.log(productList)
    const sortAtoZ = [...productList].sort()
    await expect(productList).toEqual(sortAtoZ)
    //await page.waitForTimeout(2000)

    //Z to A Sort
    await dropdown1.selectOption("za")
    const productList2 = await productCard.allTextContents()
    console.log(productList2)
    const sortZtoA = [...productList2].sort().reverse()
    await expect(productList2).toEqual(sortZtoA)
    //await page.waitForTimeout(2000)

    //price low to high sort
    await dropdown1.selectOption("lohi")
    const itemPrice1 = page.locator('.inventory_item_price')
    const priceList1 = await itemPrice1.allTextContents()
    const actualPrice1 = priceList1.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice1)
    const sortLotoHi = actualPrice1.sort((a,b)=>a-b)
    await expect(actualPrice1).toEqual(sortLotoHi)
    //await page.waitForTimeout(2000)

    //price high to low sort
    await dropdown1.selectOption("hilo")
    const itemPrice2 = page.locator('.inventory_item_price')
    const priceList2 = await itemPrice2.allTextContents()
    const actualPrice2 = priceList2.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice2)
    const sortHitoLo = actualPrice2.sort((a,b)=>b-a)
    await expect (actualPrice2).toEqual(sortHitoLo)
    //await page.waitForTimeout(2000)
        
    //add product to cart
    const myProduct = "Sauce Labs Backpack"

    for(let i=0;i<productCount;i++)
    {
        const currentProduct = await productCard.nth(i).textContent()
        if (myProduct==currentProduct)
        {
            console.log(currentProduct)
            const addToCartBtn = page.locator('.btn.btn_primary.btn_small.btn_inventory')
            await addToCartBtn.nth(i).click()
            break;
        }

    }

    await page.waitForTimeout(1000)

    //click cart button
    const cartLink = page.locator(".shopping_cart_link")
    await cartLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    await page.waitForTimeout(1000)

    //await page.pause()
    //Your cart page
    const cartItem = await page.locator(".inventory_item_name").textContent();
    await expect(cartItem).toEqual(myProduct);
    console.log("Items are correct in cart")
    await page.waitForTimeout(2000)
    //click checkout button
    const chkOutBtn = page.locator("#checkout")
    await chkOutBtn.click()

    //Your Information page
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    const fName = page.locator('#first-name')
    await fName.fill("Aswathy")
    const lName = page.locator('#last-name')
    await lName.fill("Aneesh")
    const zip = page.locator('#postal-code')
    await zip.fill("123456")
    await page.waitForTimeout(1000)

    const continueBtn = page.locator("#continue")
    await continueBtn.click()
    
    //Checkout: Overview page
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    await page.waitForTimeout(1000)
    const finishBtn = page.locator('#finish')
    await finishBtn.click()

    //Checkout: Complete! page
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    await page.waitForTimeout(1000)

    //checking Thank You message
    const confirmMsg = page.locator(".complete-header")
    await expect(confirmMsg).toHaveText("Thank you for your order!")
    const confirmMsgText = await confirmMsg.textContent()
    await expect(confirmMsgText).toContain("Thank you")

    //Back Home button
    const backBtn = page.locator('#back-to-products')
    await backBtn.click()
    //Back to inventory page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await page.waitForTimeout(1000)

    //logout
    const burgerMenu = page.locator('#react-burger-menu-btn')
    await burgerMenu.click()
    const logoutLink = page.locator('#logout_sidebar_link')
    await logoutLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/")

    await page.waitForTimeout(1000)
})