import { expect, Locator, Page } from "@playwright/test";
export class CartPage{

    page:Page
    chkOutBtn:Locator

    constructor(page:Page){
        this.page = page
        this.chkOutBtn = page.locator("#checkout")

    }

    async checkCartProduct(myProduct:string)
    {
    //const myProduct = "Sauce Labs Backpack"
    const cartItem = await this.page.locator(".inventory_item_name").textContent();
    await expect(cartItem).toEqual(myProduct);
    console.log("Items are correct in cart")
    }

    //click checkout button
    async clickCheckOutButton()
    {
    await this.chkOutBtn.click()
    }

}