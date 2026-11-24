import {test,expect} from "@playwright/test";

test("Drag and Drop", async ({page})=>{

    await page.goto("https://selenium.qabible.in/drag-drop.php");
    const source = page.locator('#todrag').locator('span',{hasText: "Draggable n°4"})
    const destination = page.locator('#mydropzone')
    await source.dragTo(destination)
    //assertion
    const list = page.locator('#mylist');
    await expect(list).toHaveText("Draggable n°4");
    const listText = await list.textContent();
    await expect(listText).toContain("n°4")
    console.log(listText);


    await page.waitForTimeout(3000)
})

test.only("Multiple Drag and Drop", async ({page})=>{

    await page.goto("https://selenium.qabible.in/drag-drop.php");
    const source = page.locator('[draggable="true"]')
    const destination = page.locator('#mydropzone')
    
    for (let i=0; i<4;i++)
    {
        await source.nth(0).dragTo(destination)
    }
    const list = page.locator('#mylist');
    await expect(list).toHaveText("Draggable n°1Draggable n°2Draggable n°3Draggable n°4")
    const listText = await list.textContent();
    await expect(listText).toContain("n°1")
    await expect(listText).toContain("n°2")
    await expect(listText).toContain("n°3")
    await expect(listText).toContain("n°4")

    //console.log(listText);

    await page.waitForTimeout(3000)
})