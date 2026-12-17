import {Given, When, Then, setDefaultTimeout} from '@cucumber/cucumber'
import { chromium } from '@playwright/test';
import { PageManager } from '../../Pages/PageManager.js';

// setDefaultTimeout(3000)

Given('login with {string} and {string}',{timeout:5000}, async function (username, password) {

    
    const loginPage = this.pageManager.getLoginPage()
    await loginPage.navigatePage()
    await loginPage.validateCorrectUserNameAndPassword(username,password)

});

When('add {string} to cart', async function (myProduct) {
    const inventoryPage = this.pageManager.getInventoryPage()
    await inventoryPage.inventoryPageCheck()
    await inventoryPage.addProductToCart(myProduct)
    await inventoryPage.clickCartIcon()
    
});

Then('verify {string} is added to the cart', async function (myProduct) {

    const cartPage = this.pageManager.getCartPage()
    await cartPage.checkCartProduct(myProduct)
    await cartPage.clickCheckOutButton()
});

When('user information {string},{string},{string} are filled', async function (fName, lName, myZip) {

    const yourInfoPage = this.pageManager.getYourInfoPage()
    await yourInfoPage.validateAndFillInfoPage(fName,lName,myZip)
    await yourInfoPage.clickContinueBtn()
});

Then('verify the Thank You page', async function () {
    const checkoutPage = this.pageManager.getCheckOutPage()
    await checkoutPage.validateAndClickFinish()
    const completePage = this.pageManager.getCompletePage()
    await completePage.validateURLAndThankYouAndBackHome()
});

When('logout from the application', async function () {

    const loginPage = this.pageManager.getLoginPage()
    await loginPage.logout()
});