import {test,expect} from '@playwright/test';

test("Checkbox @Login", async({page})=>{
    await page.goto("https://selenium.qabible.in/index.php")

    const inputForm = page.getByRole('link',{name:'Input Form'})
    await inputForm.click()

    const checkbox = page.getByText("Checkbox Demo")
    await checkbox.click()

    const cb1 = page.locator('#gridCheck');
    cb1.check();

    //assertions
    await expect(cb1).toBeChecked()

    const result1 = await cb1.isChecked();
    console.log(result1);

    await expect (result1).toBeTruthy();

    await cb1.uncheck();
    const result2 = await cb1.isChecked();
    console.log(result2);
    await expect(result2).toBeFalsy();

    await page.waitForTimeout(3000)

})