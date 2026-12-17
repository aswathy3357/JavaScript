import { expect, Locator, Page } from "@playwright/test";
export class YourInfoPage{


    page:Page
    fName:Locator
    lName:Locator
    zip:Locator
    continueBtn:Locator

    constructor(page:Page){
        this.page = page
        this.fName = page.locator('#first-name')
        this.lName = page.locator('#last-name')
        this.zip = page.locator('#postal-code')
        this.continueBtn = page.locator("#continue")
    }

    async validateAndFillInfoPage(firstName:string,lastName:string,myZip:string)
    {

    await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    
    await this.fName.fill(firstName)
    await this.lName.fill(lastName)
    await this.zip.fill(myZip)
    }
    
    async clickContinueBtn()
    {
    await this.continueBtn.click()
    }

}