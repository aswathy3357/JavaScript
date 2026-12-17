import { LoginPage } from "./LoginPage.js"
import { InventoryPage } from "./InventoryPage.js"
import { CartPage } from "./CartPage.js"
import { YourInfoPage } from "./YourInfoPage.js"
import { CheckOutPage } from "./CheckoutPage.js"
import { CompletePage } from "./CompletePage.js"

export class PageManager{
    constructor(page)
    {
        this.page = page
        this.loginPage = new LoginPage(page)
        this.inventoryPage = new InventoryPage(page)
        this.cartPage = new CartPage(page)
        this.infoPage = new YourInfoPage(page)
        this.chkoutPage = new CheckOutPage(page)
        this.completePage = new CompletePage(page)
    }

    getLoginPage()
    {
        return this.loginPage
    }

    getInventoryPage()
    {
        return this.inventoryPage
    }

    getCartPage()
    {
        return this.cartPage
    }

    getYourInfoPage()
    {
        return this.infoPage
    }

    getCheckOutPage()
    {
        return this.chkoutPage
    }

    getCompletePage()
    {
        return this.completePage
    }


}