import {test,expect} from '@playwright/test';

test('Get Booking Data', async({request})=>{

    const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
    const responseJSON = await response.json()
    //console.log(responseJSON)

    const responseStatus = response.status()
    console.log(responseStatus)

    const responseText = response.statusText()
    console.log(responseText)

    expect (responseStatus).toBe(200)
    expect (responseText).toBe('OK')
    expect (response.ok()).toBeTruthy()

    console.log(responseJSON)
    expect (responseJSON).toHaveProperty('userId',1)
    expect (responseJSON.body).toContain('suscipit')

    console.log("Get Booking status is "+ response.status())
})