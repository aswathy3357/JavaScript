import {test,expect} from '@playwright/test';
import { reverse } from 'node:dns';

test("Login Test",async({page})=>{

    test.setTimeout(40000);
    
    await page.goto("https://www.saucedemo.com")
    const username = page.locator("#user-name") 
    const password = page.locator("#password")
    const loginBtn = page.locator("#login-button")
    const errorMsg = page.locator('[data-test="error"]')

   /*
    //wrong password
    await username.fill("standard_user")
    await password.fill("dmknfdkf")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
    await expect(errorText).toContain("Username and password do not match")
    await page.waitForTimeout(2000)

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
    await page.waitForTimeout(2000)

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
    await page.waitForTimeout(2000)

    //no username
    await page.reload()
    await password.fill("secret_sauce")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText4 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect(errorText4).toContain("Username is required")
    await page.waitForTimeout(2000)

    //no password
    await page.reload()
    await username.fill("standard_user")
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText5 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Password is required")
    await expect(errorText5).toContain("Password is required")
    await page.waitForTimeout(2000)

    //no username and no password
    await page.reload()
    await expect(errorMsg).not.toBeVisible();//error invisible
    await loginBtn.click()
    await expect(errorMsg).toBeVisible();//error visible
    const errorText6 = await errorMsg.textContent();
    await expect (errorMsg).toHaveText("Epic sadface: Username is required")
    await expect(errorText6).toContain("Username is required")
    await page.waitForTimeout(2000)

    */
    
    //correct username and password
    await page.reload()
    await username.fill("standard_user")
    await password.fill("secret_sauce")
    await page.waitForTimeout(2000)
    await loginBtn.click()
    
    await expect (page).toHaveURL("https://www.saucedemo.com/inventory.html")
    console.log(await page.title());
    await expect(page).toHaveTitle("Swag Labs")
    await page.waitForTimeout(2000)

    
    const productCard = page.locator('.inventory_item_name')
    await productCard.first().waitFor({state:"visible"})
    //count products
    const productCount = await productCard.count()
    console.log(productCount)



     ///////////sort//////////////////////////
     //A-Z sort
     console.log("A-Z sort")
    const dropdown1 = page.locator(".product_sort_container")
    await dropdown1.selectOption("az")
    //List down all the products' name
    const productList = await productCard.allTextContents()
    console.log(productList)
    const sortAtoZArray = [...productList].sort()
    console.log(sortAtoZArray)
    await expect(productList).toEqual(sortAtoZArray)

    await page.waitForTimeout(2000)

    //Z-A Sort
    console.log("Z-A sort")
    await dropdown1.selectOption("za")
    const productCard1 = page.locator(".inventory_item_name ")
    await productCard1.first().waitFor({state:"visible"})
    const productList1 = await productCard1.allTextContents()
    console.log(productList1)
    const sortZtoAArray = [...productList1].sort().reverse()
    console.log(sortZtoAArray)
    await expect (productList1).toEqual(sortZtoAArray)

    await page.waitForTimeout(2000)

    //price lo to hi sort
    console.log("price low to high sort")
    await dropdown1.selectOption("lohi")
    const productCard2 = page.locator(".inventory_item_price")
    await productCard2.first().waitFor({state:"visible"})
    const priceList1 = await productCard2.allTextContents();
    const actualPrice = priceList1.map(price=>parseFloat(price.replace('$','')))
    console.log("Array from site")
    console.log(actualPrice)
    const sortLotoHiArray = actualPrice.sort((a,b)=>a-b)
    console.log(sortLotoHiArray)
    await expect (actualPrice).toEqual(sortLotoHiArray)

    await page.waitForTimeout(2000)

    //price hi to lo sort
    console.log("price high to low sort")
    await dropdown1.selectOption("hilo")
    const productCard3 = page.locator('.inventory_item_price')
    await productCard3.first().waitFor({state:"visible"})
    const priceList2 = await productCard3.allTextContents()
    const actualPrice1 = priceList2.map(price=>parseFloat(price.replace('$','')))
    console.log("Array from site")
    console.log(actualPrice1)
    const sortHitoLoArray = actualPrice1.sort((a,b)=>b-a)
    console.log(sortHitoLoArray)
    await expect(actualPrice1).toEqual(sortHitoLoArray)

    //adding products to cart

    const myProduct1 = "Sauce Labs Bike Light"
    const myProduct2 = "Sauce Labs Onesie"

    //My method//
    for(const product of productList)
    {
        if (product==myProduct1 || product==myProduct2)
        {
            console.log("Add me")
            await page.locator('.inventory_item').filter({hasText:product}).locator('.btn.btn_primary.btn_small.btn_inventory').click()
            
        }
    
       else
            console.log("Skip me")
    }

    //saving prices of selected products in variables
    const myProduct1Price = await page.locator(".inventory_item").filter({hasText:myProduct1}).locator(".inventory_item_price").textContent()
    console.log("Product1 price: "+myProduct1Price)
    const myProduct2Price = await page.locator(".inventory_item").filter({hasText:myProduct2}).locator(".inventory_item_price").textContent()
    console.log("Product2 price: "+myProduct2Price)


    await page.waitForTimeout(2000)


    //shopping cart
    const cartLink = await page.locator('.shopping_cart_link')
    await cartLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

    //Shopping cart
    const cartItems = page.locator('.inventory_item_name')
    //Items count
    const cartItemsCount = await cartItems.count()
    console.log(cartItemsCount)
    //List down items in cart
    const cartItemsList = await cartItems.allTextContents()
    console.log(cartItemsList)
    //checking correct items are added in the cart
    for (const items of cartItemsList)
    {
        if (items==myProduct1 || items==myProduct2)
        {
            console.log("Correct product in the cart")
        }
        else
        {
            console.log("Incorrect product in the cart")
        }
    }
    
    //checking prices of products in cart are correct
    const item1Price = await page.locator('.cart_item').filter({hasText:myProduct1}).locator('.inventory_item_price').textContent()
    console.log("Cart item price1: "+ item1Price)
    const item2Price = await page.locator('.cart_item').filter({hasText:myProduct2}).locator('.inventory_item_price').textContent()
    console.log("Cart item price2: "+ item2Price)

    if (myProduct1Price==item1Price && myProduct2Price==item2Price)
    {
        console.log("Prices in the cart are correct")
    }
    else
    {
        console.log("Prices in the cart are incorrect")
    }

    await page.waitForTimeout(2000)

    //checkout
    const chkOutBtn = page.locator('#checkout')
    await chkOutBtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")

    //your information page
    const fName = page.locator('#first-name')
    const lName = page.locator('#last-name')
    const zip = page.locator('#postal-code')

    //no fName,lName,zip
    const infoAlert = page.locator('[data-test="error"]')
    await expect(infoAlert).not.toBeVisible()
    const continueBtn = page.locator("#continue")
    await continueBtn.click()
    await expect(infoAlert).toBeVisible()
    await expect(infoAlert).toHaveText("Error: First Name is required")
    const infoAlertText = await infoAlert.textContent()
    await expect (infoAlertText).toContain("First Name is required")

    await page.waitForTimeout(2000)

    //fName only
    await fName.fill("Aswathy")
    await continueBtn.click()
    await expect(infoAlert).toBeVisible()
    await expect(infoAlert).toHaveText("Error: Last Name is required")
    const infoAlertText1 = await infoAlert.textContent()
    await expect (infoAlertText1).toContain("Last Name is required")

    await page.waitForTimeout(2000)

    //fName and lName only
    await fName.fill("Aswathy")
    await lName.fill("Aneesh")
    await continueBtn.click()
    await expect(infoAlert).toBeVisible()
    await expect(infoAlert).toHaveText("Error: Postal Code is required")
    const infoAlertText2 = await infoAlert.textContent()
    await expect (infoAlertText2).toContain("Postal Code is required")

    await page.waitForTimeout(2000)

    //fName,lName,zip
    await fName.fill("Aswathy")
    await lName.fill("Aneesh")
    await zip.fill("123456")
    await continueBtn.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")

    await page.waitForTimeout(2000)

    //checkout overview
    //correct products in checkout page
    const chkOutList = page.locator(".inventory_item_name")
    const myProductList = await chkOutList.allTextContents()
    console.log("Products in checkout: ")
    console.log(myProductList)
    
    for(const myProduct of myProductList)
    {
        if (myProduct==myProduct1 || myProduct==myProduct2)
        {
            console.log("Correct product for checkout")
        }
        else
        {
            console.log("Incorrect product for checkout")
        }
    }

    //correct price for products in checkout page

    const chkout1Price = await page.locator('.cart_item').filter({hasText:myProduct1}).locator('.inventory_item_price').textContent()
    console.log("Chkout item price1: "+ chkout1Price)
    const chkout2Price = await page.locator('.cart_item').filter({hasText:myProduct2}).locator('.inventory_item_price').textContent()
    console.log("Chkout item price2: "+ chkout2Price)

    if (myProduct1Price==chkout1Price && myProduct2Price==chkout2Price)
    {
        console.log("Prices in the checkout are correct")
    }
    else
    {
        console.log("Prices in the checkout are incorrect")
    }





    /////////subtotal price//////////////////
    const chkOutPrice = page.locator(".inventory_item_price")
    const chkOutValue = await chkOutPrice.allTextContents()
    const finalPrices = await chkOutValue.map(price=>parseFloat(price.replace('$','')))
    console.log("Prices to add up: ")
    console.log(finalPrices)
    const priceSum = finalPrices.reduce((sum,value)=>sum+value,0)
    console.log(priceSum)
    const subTotal = await page.locator('.summary_subtotal_label').allTextContents()
    console.log("Subtotal: "+subTotal)
    const subTotalMapped = await subTotal.map(price=>parseFloat(price.replace('Item total: $','')))
    console.log("Mapped subtotal: "+subTotalMapped)

    await expect(priceSum).toEqual(subTotalMapped[0])
    console.log("Subtotal is correct")

    /////Tax////
    const tax = Number((priceSum*(8.01/100)).toFixed(2));
    console.log("Tax is: "+tax)
    const chkoutTax = await page.locator(".summary_tax_label").textContent()
    console.log(chkoutTax)
    const chkoutTaxExtracted = parseFloat(chkoutTax.replace(/[^0-9.]/g, ""));
    console.log(chkoutTaxExtracted)
    await expect(tax).toEqual(chkoutTaxExtracted)
    console.log("Tax is correct")

    //Total price..work in progress..............////
    const total = priceSum+tax


    await page.waitForTimeout(2000)


    //logout
    const burgerMenu = page.locator('#react-burger-menu-btn')
    await burgerMenu.click()
    const logoutLink = page.locator('#logout_sidebar_link')
    await logoutLink.click()
    await expect(page).toHaveURL("https://www.saucedemo.com/")
    
    await page.waitForTimeout(3000)
})