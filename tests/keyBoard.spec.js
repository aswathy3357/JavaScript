import {test,expect} from "@playwright/test";

test("Keyboard action", async ({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php")

    const fName = page.locator('#validationCustom01');
    const lName = page.locator('#validationCustom02');
    const zip = page.locator('#validationCustom05');

    //fill with keyboard (copy input from fName to lName)
    await fName.focus()
    await page.keyboard.type("Aswathy")
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await lName.focus()
    await page.keyboard.press("Control+V")
    await page.keyboard.press("Enter")

    await page.waitForTimeout(3000)

});