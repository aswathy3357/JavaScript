import test from "@playwright/test";

test ("Sample test",async ({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.google.com/");

})

test.only ("Amazon test", async ({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://www.amazon.com/")

})