import { expect, Locator, Page } from "@playwright/test";
export class CheckOutPage{

    page:Page
    finishBtn:Locator

    constructor(page:Page){
        this.page = page
        this.finishBtn = page.locator('#finish')
    }

    async validateAndClickFinish()
    {
    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    await this.page.waitForTimeout(1000)
    await this.finishBtn.click()
    }

}


