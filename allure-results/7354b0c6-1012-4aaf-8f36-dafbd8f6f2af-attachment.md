# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\getBooking.spec.js >> Get Booking Data
- Location: tests\APITesting\getBooking.spec.js:3:1

# Error details

```
Error: apiRequestContext.get: read ECONNRESET
Call log:
  - → GET https://jsonplaceholder.typicode.com/posts/1
    - user-agent: Playwright/1.65.1 (x64; windows 10.0) node/24.21
    - accept: */*
    - accept-encoding: gzip,deflate,br

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | 
  3  | test('Get Booking Data', async({request})=>{
  4  | 
> 5  |     const response = await request.get("https://jsonplaceholder.typicode.com/posts/1")
     |                                    ^ Error: apiRequestContext.get: read ECONNRESET
  6  |     //console.log(response)
  7  |     const responseJSON = await response.json()
  8  |     console.log(responseJSON)
  9  | 
  10 | })
```