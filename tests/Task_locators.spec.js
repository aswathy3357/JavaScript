import test from "@playwright/test";

test("Task",async ({page})=>{

    await page.goto("https://selenium.qabible.in/simple-form-demo.php");
    //get by placeholder
    await page.getByPlaceholder("Message").fill("Hello World");

    //get by attribute=value
    //await page.locator('[Placeholder="Message"]').fill("Hello World");

    //get by role
    await page.getByRole("button",{name: "Show Message"}).click();

    //get by Id
    await page.locator('#value-a').fill("100");

    //get by xpath
    await page.locator('//input[@id="value-b"]').fill("50");

    //get by role
    await page.getByRole("button",{name: "Get Total"}).click();
    
    await page.waitForTimeout(3000);

})