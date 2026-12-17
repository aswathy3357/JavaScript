# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCreateToken.spec.js >> Patch Partial Update Booking
- Location: tests\APITesting\postCreateToken.spec.js:83:6

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  1   | import {test,expect} from '@playwright/test';
  2   | import { create } from 'node:domain';
  3   | 
  4   | test('Post Create Token', async({request})=>{
  5   | 
  6   |     const authData = {
  7   |     "username" : "admin",
  8   |     "password" : "password123"
  9   |     }
  10  | 
  11  |     const response = await request.post("https://restful-booker.herokuapp.com/auth",
  12  |         {
  13  |             headers:{'Content-Type': 'application/json'},
  14  |             data:authData
  15  |         }
  16  |         
  17  |     )
  18  |     const responseJSON = await response.json()
  19  |     console.log(responseJSON)
  20  | 
  21  | })
  22  | 
  23  | //create
  24  | 
  25  | test('Post Create Booking', async({request})=>{
  26  | 
  27  |      const authData = {
  28  |     "firstname" : "Jim",
  29  |     "lastname" : "Brown",
  30  |     "totalprice" : 111,
  31  |     "depositpaid" : true,
  32  |     "bookingdates" : {
  33  |         "checkin" : "2018-01-01",
  34  |         "checkout" : "2019-01-01"
  35  |     },
  36  |     "additionalneeds" : "Lunch"
  37  | }
  38  | 
  39  |     const response = await request.post("https://restful-booker.herokuapp.com/booking",
  40  |         {
  41  |             headers:{'Content-Type': 'application/json'},
  42  |             data:authData
  43  |         }
  44  |         
  45  |     )
  46  |     const responseJSON = await response.json()
  47  |     console.log(responseJSON)
  48  | 
  49  | })
  50  | //update
  51  | 
  52  | test('Put Update Booking', async({request})=>{
  53  | 
  54  |     const authData = {
  55  |     "firstname" : "Aswathy",
  56  |     "lastname" : "Aneesh",
  57  |     "totalprice" : 111,
  58  |     "depositpaid" : true,
  59  |     "bookingdates" : {
  60  |         "checkin" : "2018-01-01",
  61  |         "checkout" : "2019-01-01"
  62  |     },
  63  |     "additionalneeds" : "Breakfast"
  64  | }
  65  | 
  66  |     const response = await request.put("https://restful-booker.herokuapp.com/booking/2754",
  67  |         {
  68  |             headers:{'Content-Type': 'application/json',
  69  |                 'Accept':'application/json',
  70  |                 'Cookie':'token=40900c0f7cbdd34'
  71  |             },
  72  |             data:authData
  73  |         }
  74  |         
  75  |     )
  76  |     const responseJSON = await response.json()
  77  |     console.log(responseJSON)
  78  | 
  79  | })
  80  | 
  81  | 
  82  | //partial update
  83  | test.only('Patch Partial Update Booking', async({request})=>{
  84  | 
  85  |     const authData = {
  86  |     "firstname" : "Darshan",
  87  |     "lastname" : "Aswathy"
  88  | }
  89  |     const response = await request.patch("https://restful-booker.herokuapp.com/booking/2754",
  90  |         {
  91  |             headers:{'Content-Type': 'application/json',
  92  |                 'Accept':'application/json',
  93  |                 'Cookie':'token=53f93ddae158d0a'
  94  |             },
  95  |             data:authData
  96  |         }
  97  |         
  98  |     )
> 99  |     const responseJSON = await response.json()
      |                          ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  100 |     console.log(responseJSON)
  101 | 
  102 | })
  103 | 
  104 | //delete
```