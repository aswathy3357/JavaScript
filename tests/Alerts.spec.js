import {test,expect} from '@playwright/test';

test.only('Alert box', async({page})=>{

await page.goto("https://selenium.qabible.in/javascript-alert.php")
const alertBtn = page.getByRole("Button", {name:"Click me!"})

page.on('dialog', async dialog=>{
    await page.waitForTimeout(3000);
    console.log(dialog.type());
    console.log(dialog.message());
    await dialog.accept();
})

await alertBtn.nth(0).click()

await page.waitForTimeout(3000)
})

test("Confirm box", async({page})=>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    const confirmBtn = page.getByRole("Button", {name:"Click me!"})

    page.on('dialog',async dialog=>{

        await page.waitForTimeout(3000);
        console.log(await dialog.message());
        console.log(await dialog.type());
        //await dialog.accept();
        await dialog.dismiss();

    })

    await confirmBtn.nth(1).click();

    await page.waitForTimeout(5000);
})

test("Prompt box", async({page})=>{

    await page.goto("https://selenium.qabible.in/javascript-alert.php")
    const promptBtn = page.getByRole("Button", {name:"Click for Prompt Box"})

page.on('dialog',async dialog=>{

    await page.waitForTimeout(3000);
    console.log(dialog.type());
    console.log(dialog.message());
    console.log(dialog.defaultValue());
    await dialog.accept("Aswathy");
})
    await promptBtn.click();

    await page.waitForTimeout(3000);
    
})

