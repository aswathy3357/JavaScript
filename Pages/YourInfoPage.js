import { expect } from "@playwright/test";
export class YourInfoPage{

    constructor(page){
        this.page = page
        this.fName = page.locator('#first-name')
        this.lName = page.locator('#last-name')
        this.zip = page.locator('#postal-code')
        this.continueBtn = page.locator("#continue")
    }

    async validateAndFillInfoPage()
    {

    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    
    await this.fName.fill("Aswathy")
    await this.lName.fill("Aneesh")
    await this.zip.fill("123456")
    }
    
    async clickContinueBtn()
    {
    await this.continueBtn.click()
    }

}