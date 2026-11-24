import {test,expect} from "@playwright/test";

test.skip("Select single input from DD", async ({page})=>{

    await page.goto("https://selenium.qabible.in/select-input.php");
    const dropdown1 = page.locator('#single-input-field')
    await dropdown1.selectOption("Red")

    const msg1 = page.locator('#message-one');
    const msgValue1 = await msg1.textContent();
    await expect(msg1).toHaveText("Selected Color : Red");
    await expect(msgValue1).toContain("Red");



    await page.waitForTimeout(3000)
})

test.skip('select multiple input from dd using mouse', async({page})=>{

    await page.goto("https://selenium.qabible.in/select-input.php")
    const dropdown2 = page.locator("#multi-select-field")

    //Making multiple selection using Control button - Red and Green
    const box = await dropdown2.boundingBox();
    await dropdown2.click();

    // Click Red (first option)
    await page.mouse.click(
        box.x + 20,
        box.y + 10
);

    // Hold Ctrl and click Green (third option)
    await page.keyboard.down("Control");

    await page.mouse.click(
        box.x + 20,
        box.y + 70
);

    await page.keyboard.up("Control");


    await page.waitForTimeout(3000)

    //checking button clicks and related assertions
    const firstBtn = page.locator("#button-first"); //button1
    const allBtn = page.locator('#button-all'); //button2
    const msg1 = page.locator("#message-two"); //msg after buttons clicked

    await expect(msg1).not.toBeVisible()//before button clicks, msg to be invisible

    await firstBtn.click();//button 1 clicked
    await expect(msg1).toBeVisible()//after button clicks, msg to be visible
    const msgText1 = await msg1.textContent();
    await expect(msg1).toHaveText("First selected color is : Red")//expected msg text
    await expect(msgText1).toContain("Red");//expected substring



    await page.waitForTimeout(3000)

    await allBtn.click();//button 2 clicked
    await expect(msg1).toBeVisible()//after button clicks, msg to be visible
    const msgText2 = await msg1.textContent();
    await expect(msg1).toHaveText("All selected colors are : Red,Green")//expected msg text
    await expect(msgText2).toContain("Red,Green");//expected substring

    console.log(msgText1)
    console.log(msgText2)
    
    await page.waitForTimeout(3000)

})

test ('select multiple input from dd using keyboard', async({page})=>{

    await page.goto("https://selenium.qabible.in/select-input.php")
    const dropdown2 = page.locator("#multi-select-field")
    //await dropdown2.selectOption(["Red", "Green"])
    await dropdown2.focus();

// Select the 1st option
await page.keyboard.press('Home');
await page.keyboard.press('Space');

// Hold Ctrl to preserve the first selection
await page.keyboard.down('Control');

// Move to the 3rd option
await page.keyboard.press('ArrowDown');
await page.keyboard.press('ArrowDown');

// Select the 3rd option
await page.keyboard.press('Space');

await page.keyboard.up('Control');

    await page.waitForTimeout(3000)

   
   

})