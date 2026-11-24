import {test,expect} from '@playwright/test';

test('Single Modal', async ({page})=>{

    await page.goto("https://selenium.qabible.in/bootstrap-modal.php")
    const singleModalButton = page.getByRole("button",{name:"Launch modal"})
    await singleModalButton.nth(0).click()

    const modal = page.locator("#exampleModalCenter")
    const closeBtn = modal.locator(".btn.btn-secondary")
    await closeBtn.click()


    await page.waitForTimeout(3000)
})

test.only('Multiple Modal', async ({page})=>{

    await page.goto("https://selenium.qabible.in/bootstrap-modal.php")
    const multipleModalButton = page.getByRole("button",{name:"Launch modal"})
    await multipleModalButton.nth(1).click()

    await page.locator('#exampleModalCenter1').locator('.btn.btn-primary').nth(0).click()
    await page.locator('#exampleModalCenter2').locator('.btn.btn-secondary').click()
    await page.locator('#exampleModalCenter1').locator('.btn.btn-secondary').click()

    await page.waitForTimeout(3000)
})