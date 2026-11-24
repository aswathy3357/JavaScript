import {test,expect} from '@playwright/test';

test("Radio button", async({page})=>{

    await page.goto("https://selenium.qabible.in/radio-button-demo.php");
    
    const fRadio = page.getByRole('radio',{name:"Female"});
    await fRadio.first().click();

    const msg1 = page.locator('#message-one');
    await expect(msg1).not.toBeVisible();

    const showBtn = page.locator('#button-one');
    await showBtn.click();

    await expect(msg1).toBeVisible();

    const msgValue1 = await msg1.textContent();
    await expect(msg1).toHaveText("Radio button 'Female' is checked");
    await expect(msgValue1).toContain("Female");

    const visibleCheck = await msg1.isVisible();
    console.log(visibleCheck);


    console.log(msgValue1);

    await page.waitForTimeout(3000)

})