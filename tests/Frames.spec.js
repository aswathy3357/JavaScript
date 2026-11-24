import {test,expect} from '@playwright/test';

test("iFrames",async({page})=>{

await page.goto("https://demoqa.com/frames")

const frame1 = page.frameLocator('#frame1')
const heading1 = await frame1.locator('#sampleHeading').textContent();
console.log(heading1);

await page.waitForTimeout(3000)

})