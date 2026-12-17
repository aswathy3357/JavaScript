import {expect} from "@playwright/test"
export class HomePageDB{

    constructor(page)
    {   
        this.page = page
        this.loginLink = page.locator('#login2')
        this.usernameField = page.locator('#loginusername')
        this.passwordField = page.locator('#loginpassword')
        this.loginBtn = page.getByRole('button',{name:'Log in'})
        this.productCard = page.locator('.hrefch')
        this.productLink = page.locator('.hrefch')
        this.productName = page.locator('.name')
        this.addToCartBtn = page.locator('.btn.btn-success.btn-lg')
    }

    async addProductToCart(validUsername,validPwd,myProduct)
    {
       await this.page.goto("https://demoblaze.com/index.html")
        await this.loginLink.click()

    await this.usernameField.fill(validUsername)

    await this.passwordField.fill(validPwd)

    const loginDialogPromise = this.page.waitForEvent('dialog', {timeout:3000})
    .catch(() => null)

    await this.loginBtn.click()

    const loginDialog = await loginDialogPromise

if(loginDialog)
{
    console.log("Login error:", loginDialog.message())
    await loginDialog.accept()
}
else
{
await expect(this.page.locator('#nameofuser'))
    .toContainText(`Welcome ${validUsername}`)

    console.log("Login successful")
}

    //const myProduct = "HTC One M9"

let productFound = false;

for (let pageNo = 1; pageNo <= 2; pageNo++)
{
    await this.productCard.first().waitFor({state:"visible"})

    // count products
    const productCount = await this.productCard.count()
    console.log("Product count:", productCount)

    // search for product
    for(let i=0; i<productCount; i++)
    {
        const currentProduct = await this.productCard.nth(i).textContent()

        if (myProduct.trim().toLowerCase() == currentProduct.trim().toLowerCase())
        {
            console.log("Product found:", currentProduct)

            await this.productCard.nth(i).click()

            await this.page.waitForTimeout(2000)

            productFound = true;
            break;
        }
    }

    if(productFound)
    {
        break;
    }

    // Navigate to second page
if(pageNo < 2)
{
    const firstProduct = await this.productCard.first().textContent()

    await this.page.locator('#next2').click()

    // Wait for the first page products to disappear
    await expect(this.productCard.first()).not.toHaveText(firstProduct)

    // Wait until products are loaded again
    await this.productCard.first().waitFor({state:"visible"})

    console.log("Products on next page:",
        await this.productCard.allTextContents())
}
}

if(!productFound)
{
    throw new Error("Product not found in both pages")
}

    //check product is in the cart
    await expect(this.productName).toHaveText(myProduct);
    //click the 'Add to cart' link
    //click the OK button in the alert
    const dialogPromise = this.page.waitForEvent('dialog')

    await this.addToCartBtn.click();
    const dialog = await dialogPromise;
    console.log("Cart message:", dialog.message());
    expect(dialog.message()).toBe("Product added.");
    await this.page.waitForTimeout(2000)
    await dialog.accept();
}
}