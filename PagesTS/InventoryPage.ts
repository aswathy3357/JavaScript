import {expect, Locator, Page} from "@playwright/test";
export class InventoryPage{

        page:Page
        productCard:Locator
        dropdown1:Locator
        itemPrice1:Locator
        itemPrice2:Locator
        cartLink:Locator

        constructor(page:Page){

            this.page = page
            this.productCard = page.locator('.inventory_item_name')
            this.dropdown1 = page.locator('.product_sort_container')
            this.itemPrice1 = page.locator('.inventory_item_price')
            this.itemPrice2 = page.locator('.inventory_item_price')
            this.cartLink = page.locator(".shopping_cart_link")
        }

        async inventoryPageCheck()
        {
            //Logged into inventory page
            await expect (this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
            console.log(await this.page.title());
            await expect(this.page).toHaveTitle("Swag Labs")
            //await page.waitForTimeout(2000)
        }

        async countProduct()
        {
            await this.productCard.first().waitFor({state:"visible"})
            //count products
            const productCount = await this.productCard.count()
            console.log(productCount)
        }

    ///////////Sorts//////////////
    //A to Z Sort//
    async AtoZSort()
    {   
            await this.dropdown1.selectOption("az")
            //List down all the products' name
            const productList = await this.productCard.allTextContents()
            console.log(productList)
            const sortAtoZ = [...productList].sort()
            await expect(productList).toEqual(sortAtoZ)
            //await page.waitForTimeout(2000)
    }

    //Z to A Sort//
    async ZtoASort()
    {
    await this.dropdown1.selectOption("za")
    const productList2 = await this.productCard.allTextContents()
    console.log(productList2)
    const sortZtoA = [...productList2].sort().reverse()
    await expect(productList2).toEqual(sortZtoA)
    //await page.waitForTimeout(2000)
    }

//price low to high sort
    async LoToHiSort()
    {
    await this.dropdown1.selectOption("lohi")
   
    const priceList1 = await this.itemPrice1.allTextContents()
    const actualPrice1 = priceList1.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice1)
    const sortLotoHi = actualPrice1.sort((a,b)=>a-b)
    await expect(actualPrice1).toEqual(sortLotoHi)
    //await page.waitForTimeout(2000)
    }

    //price high to low sort
    async HiToLoSort()
    {
    await this.dropdown1.selectOption("hilo")
   
    const priceList2 = await this.itemPrice2.allTextContents()
    const actualPrice2 = priceList2.map(price=>parseFloat(price.replace('$','')))
    console.log(actualPrice2)
    const sortHitoLo = actualPrice2.sort((a,b)=>b-a)
    await expect (actualPrice2).toEqual(sortHitoLo)
    //await page.waitForTimeout(2000)
    }

    //Add product to cart//
    async addProductToCart(myProduct:string)
    {
         //const myProduct = "Sauce Labs Backpack"
         await this.productCard.first().waitFor({state:"visible"})
            //count products
            const productCount = await this.productCard.count()

    for(let i=0;i<productCount;i++)
    {
        const currentProduct = await this.productCard.nth(i).textContent()
        if (myProduct==currentProduct)
        {
            console.log(currentProduct)
            const addToCartBtn = this.page.locator('.btn.btn_primary.btn_small.btn_inventory')
            await addToCartBtn.nth(i).click()
            break;
        }

    }
    //await page.waitForTimeout(1000)
    }

    async clickCartIcon()
    {
    
    await this.cartLink.click()
    await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    //await this.page.waitForTimeout(1000)
    }

}
