import {test,expect} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { InventoryPage } from '../Pages/InventoryPage';
import { CartPage } from '../Pages/CartPage';
import { YourInfoPage } from '../Pages/YourInfoPage';
import { CheckOutPage } from '../Pages/CheckoutPage';
import { CompletePage } from '../Pages/CompletePage';


test("Swag Labs Test",async({page})=>{

    test.setTimeout(50000);
    
///////////LOGIN PAGE////////////////////////////////////
    const loginPage = new LoginPage(page)

    await loginPage.navigatePage()
    await loginPage.validateNoPassword()
    await loginPage.validateNoUserName()
    await loginPage.validateNoUserNameAndPassword()
    await loginPage.validateWrongPassword()
    await loginPage.validateWrongUserName()
    await loginPage.validateWrongUserNameAndPassword()
    await loginPage.validateCorrectUserNameAndPassword()
//////////LOGIN PAGE END/////////////////////////////////

///////////INVENTORY PAGE////////////////////////////////
    const inventoryPage = new InventoryPage(page)

    await inventoryPage.inventoryPageCheck()
    await inventoryPage.countProduct()

   //Sorts//
    await inventoryPage.AtoZSort()
    await page.waitForTimeout(1000)
    await inventoryPage.ZtoASort()
    await page.waitForTimeout(1000)
    await inventoryPage.LoToHiSort()
    await page.waitForTimeout(1000)
    await inventoryPage.HiToLoSort()
    await page.waitForTimeout(1000)

   //Add products to cart
    await inventoryPage.addProductToCart()
    await page.waitForTimeout(1000)

   //Click cart button
    await inventoryPage.clickCartIcon()
    await page.waitForTimeout(1000)
///////////INVENTORY PAGE END////////////////////////////////////
    

///////////////YOUR CART PAGE////////////////////////////////////     
    const cartPage = new CartPage(page)
    await cartPage.checkCartProduct()
    await page.waitForTimeout(1000)
    await cartPage.clickCheckOutButton()
///////////////YOUR CART PAGE END////////////////////////////////

////YOUR INFORMATION PAGE////////////////////////////////////////
    const infoPage = new YourInfoPage(page)
    await infoPage.validateAndFillInfoPage()
    await page.waitForTimeout(2000)
    await infoPage.clickContinueBtn() 
/////YOUR INFORMATION PAGE END//////////////////////////////////

/////Checkout Overview Page/////////////////////////////////////
    const chkoutPage = new CheckOutPage(page)
    await chkoutPage.validateAndClickFinish()
/////Checkout Overview Page END/////////////////////////////////

///////Checkout Complete page//////////////////////////////////
    const completePage = new CompletePage(page)
    await completePage.validateURLAndThankYouAndBackHome()
///////Checkout Complete page END//////////////////////////////
    
/////////////Back to inventory page////////////////////////////
    await inventoryPage.inventoryPageCheck()
    await page.waitForTimeout(1000)
    
/////////////Logout////////////////////////////////////////////
    await loginPage.logout()
    await page.waitForTimeout(1000)
})