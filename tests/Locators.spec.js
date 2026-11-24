import test from "@playwright/test";

test("Page fixture", async({page})=>{

    await page.goto("https://selenium.qabible.in/form-submit.php");
    await page.locator("#validationCustom01").fill("Aswathy");
    await page.locator(".form-control").nth(1).fill("Aneesh");
    await page.locator('[placeholder="Username"]').fill("aswathyp");
    //xpath with tag name
    await page.locator('//input[@placeholder="City"]').fill("Kochi");
    //xpath without tag name
    await page.locator('//*[@placeholder="State"]').fill("Kerala");

    await page.getByPlaceholder("Zip").fill("123456");

    await page.getByLabel("Agree to terms and conditions").check();
    await page.getByRole("button",{name:"Submit form"}).click();

    await page.waitForTimeout(3000);
})