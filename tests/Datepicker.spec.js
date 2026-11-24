import {test,expect} from '@playwright/test';

test('Date Picker', async({page})=>{

    await page.goto("https://selenium.qabible.in/date-picker.php")

    const singleCalendar = page.locator('#single-input-field')
    await singleCalendar.click()

    await page.locator('.datepicker-days').locator('th.datepicker-switch').click()
    await page.locator('.datepicker-months').locator('th.datepicker-switch').click()
    

    const year = 1999
    const month = 11
    const day = 10

    while(true){
    const yearRange = await page.locator('.datepicker-years').locator('th.datepicker-switch').textContent()
    console.log(yearRange)
    
    const startYear = yearRange.split('-')[0]
    const endYear = yearRange.split('-')[1]
    console.log (startYear+" "+endYear)

    if (year>=startYear && year<=endYear)
    {
        break;
    }
    else if(year<=startYear)
    {
        await page.locator('.datepicker-years').locator('th.prev').click()
    }
    else
    {
        await page.locator('.datepicker-years').locator('th.next').click()
    }
}
    await page.locator('span.year',{hasText:year}).click();
    await page.waitForTimeout(3000)
    await page.locator('.datepicker-months').locator('.month').nth(month-1).click();
    await page.waitForTimeout(3000)
    await page.locator('.datepicker-days').locator('.day:not(.new)',{hasText:new RegExp(`^${day}$`)}).click();

    await page.waitForTimeout(3000)

    const selectedDate = await singleCalendar.inputValue();
    console.log(selectedDate)

    const showDateBtn = page.locator('#button-one')
    await showDateBtn.click()
    
    const dateLabel = await page.locator('#message-one').textContent()
    console.log(dateLabel)
    await expect (dateLabel).toContain(selectedDate);

    await page.waitForTimeout(3000)
})