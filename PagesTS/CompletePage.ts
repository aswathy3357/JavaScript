import { expect, Locator, Page } from "@playwright/test";
export class CompletePage{

    page:Page
    confirmMsg:Locator
    backBtn:Locator

    constructor(page:Page){
        this.page = page
        this.confirmMsg = page.locator(".complete-header")
        this.backBtn = page.locator('#back-to-products')
        
    }

    async validateURLAndThankYouAndBackHome()
    {
    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    await this.page.waitForTimeout(1000)

    //checking Thank You message
    await expect(this.confirmMsg).toHaveText("Thank you for your order!")
    const confirmMsgText = await this.confirmMsg.textContent()
    await expect(confirmMsgText).toContain("Thank you")

    //Click Back Home button
    await this.backBtn.click()
    }

}


