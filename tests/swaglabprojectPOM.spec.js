import {test,expect} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { InventoryPage } from '../Pages/InventoryPage';
import { CartPage } from '../Pages/CartPage';
import { YourInfoPage } from '../Pages/YourInfoPage';
import { CheckOutPage } from '../Pages/CheckoutPage';
import { CompletePage } from '../Pages/CompletePage';
import { PageManager } from '../Pages/PageManager';
import testData from "../Utils/TestData.json" with {"type":"json"}

//converting json object to javascript object
//const testObj = JSON.stringify(testData);
//const obj = JSON.parse(testObj);

for (const obj of testData)
{
test(`Swag Labs Test ${obj.TCID}`,async({page})=>{

    test.setTimeout(50000);
    

    const pageManager = new PageManager(page)

    const loginPage = pageManager.getLoginPage()
    const inventoryPage = pageManager.getInventoryPage()
    const cartPage = pageManager.getCartPage()
    const infoPage = pageManager.getYourInfoPage()
    const chkoutPage = pageManager.getCheckOutPage()
    const completePage = pageManager.getCompletePage()
    

    
///////////LOGIN PAGE////////////////////////////////////
    

    await loginPage.navigatePage()
    await loginPage.validateNoPassword(obj.uname)
    await loginPage.validateNoUserName(obj.pwd)
    await loginPage.validateNoUserNameAndPassword()
    await loginPage.validateWrongPassword(obj.uname,obj.invalidPwd)
    await loginPage.validateWrongUserName(obj.invalidUname,obj.pwd)
    await loginPage.validateWrongUserNameAndPassword(obj.invalidUname,obj.invalidPwd)
    await loginPage.validateCorrectUserNameAndPassword(obj.uname,obj.pwd)
//////////LOGIN PAGE END/////////////////////////////////

///////////INVENTORY PAGE////////////////////////////////
    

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
    await inventoryPage.addProductToCart(obj.myProduct)
    await page.waitForTimeout(1000)

   //Click cart button
    await inventoryPage.clickCartIcon()
    await page.waitForTimeout(1000)
///////////INVENTORY PAGE END////////////////////////////////////
    

///////////////YOUR CART PAGE////////////////////////////////////     
    
    await cartPage.checkCartProduct(obj.myProduct)
    await page.waitForTimeout(1000)
    await cartPage.clickCheckOutButton()
///////////////YOUR CART PAGE END////////////////////////////////

////YOUR INFORMATION PAGE////////////////////////////////////////
    
    await infoPage.validateAndFillInfoPage(obj.firstName,obj.lastName,obj.myZip)
    await page.waitForTimeout(2000)
    await infoPage.clickContinueBtn() 
/////YOUR INFORMATION PAGE END//////////////////////////////////

/////Checkout Overview Page/////////////////////////////////////
    
    await chkoutPage.validateAndClickFinish()
/////Checkout Overview Page END/////////////////////////////////

///////Checkout Complete page//////////////////////////////////
    
    await completePage.validateURLAndThankYouAndBackHome()
///////Checkout Complete page END//////////////////////////////
    
/////////////Back to inventory page////////////////////////////
    await inventoryPage.inventoryPageCheck()
    await page.waitForTimeout(1000)
    
/////////////Logout////////////////////////////////////////////
    await loginPage.logout()
    await page.waitForTimeout(1000)
})
}