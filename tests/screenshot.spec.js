import {test,expect} from '@playwright/test'

test ("Screenshot", async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php")
    await page.screenshot({path:`screenshots/home${Date.now()}.png`,fullPage:true})
    const fName = page.locator("#validationCustom01")
    await fName.screenshot({path:`screenshots/home${Date.now()}.png`})

    await page.waitForTimeout(2000)
})

test.only ("Visual comparison", async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php")
    await expect(page).toHaveScreenshot('screen1.png')

    await page.waitForTimeout(2000)

})