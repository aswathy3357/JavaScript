import {test,expect} from '@playwright/test';

test('Child Window', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://selenium.qabible.in/window-popup.php");
    
    //const FBLikeBtn = page.locator("//a[@title='Follow @obsqurazone on Facebook']")
    //const FBLikeBtn = page.locator('[title="Follow @obsqurazone on Facebook"]')
    const FBLikeBtn = await page.getByRole("link", {name:"Like us On Facebook"})

    console.log("Parent window title is "+await page.title());

    const [childWindow] = await Promise.all([
        
        context.waitForEvent("page"),
        FBLikeBtn.click()
    ])

    await childWindow.waitForLoadState();
    console.log("Child window title is "+await childWindow.title());
    await childWindow.close();
    
    await page.waitForTimeout(3000);
})