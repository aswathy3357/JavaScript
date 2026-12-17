import { LoginPage } from "../PagesTS/LoginPage.ts"
import { InventoryPage } from "../PagesTS/InventoryPage.ts"
import { CartPage } from "../PagesTS/CartPage.ts"
import { YourInfoPage } from "../PagesTS/YourInfoPage.ts"
import { CheckOutPage } from "../PagesTS/CheckOutPage.ts"
import { CompletePage } from "../PagesTS/CompletePage.ts"

export class PageManager{

page:any
loginPage : LoginPage
inventoryPage:InventoryPage
cartPage:CartPage
infoPage:YourInfoPage
chkoutPage:CheckOutPage
completePage:CompletePage

    constructor(page:any)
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