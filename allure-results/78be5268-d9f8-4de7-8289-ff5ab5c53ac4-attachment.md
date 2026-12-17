# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCreateToken.spec.js >> Put Update Booking
- Location: tests\APITesting\postCreateToken.spec.js:59:6

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  1   | import {test,expect} from '@playwright/test';
  2   | import { create } from 'node:domain';
  3   | import { getToken } from '../../Utils/AuthHelper.js';
  4   | 
  5   | let bookingID;
  6   | //create token
  7   | test('Post Create Token', async({request})=>{
  8   | 
  9   |     const authData = {
  10  |     "username" : "admin",
  11  |     "password" : "password123"
  12  |     }
  13  | 
  14  |     const response = await request.post("https://restful-booker.herokuapp.com/auth",
  15  |         {
  16  |             headers:{'Content-Type': 'application/json'},
  17  |             data:authData
  18  |         }
  19  |     )
  20  | 
  21  |     const responseJSON = await response.json()
  22  |     console.log(responseJSON)
  23  | 
  24  |     expect (responseJSON.token).not.toBeNull()
  25  |     console.log("Create token status is "+ response.status())
  26  | })
  27  | 
  28  | //create booking
  29  | test('Post Create Booking', async({request})=>{
  30  | 
  31  |      const authData = {
  32  |     "firstname" : "Aswathy",
  33  |     "lastname" : "Prameela",
  34  |     "totalprice" : 111,
  35  |     "depositpaid" : false,
  36  |     "bookingdates" : {
  37  |         "checkin" : "2018-01-01",
  38  |         "checkout" : "2019-01-01"
  39  |     },
  40  |     "additionalneeds" : "Breakfast"
  41  | }
  42  | 
  43  |     const response = await request.post("https://restful-booker.herokuapp.com/booking",
  44  |         {
  45  |             headers:{'Content-Type': 'application/json'},
  46  |             data:authData
  47  |         }
  48  |         
  49  |     )
  50  |     const responseJSON = await response.json()
  51  |     console.log(responseJSON)
  52  |     console.log("Create Booking status is "+ response.status())
  53  |     bookingID = responseJSON.bookingid
  54  |     //console.log(bookingID)
  55  | 
  56  | })
  57  | 
  58  | //update booking
  59  | test.only('Put Update Booking', async({request})=>{
  60  | 
  61  |     const authData = {
  62  |     "firstname" : "Aneesh",
  63  |     "lastname" : "Mohanan",
  64  |     "totalprice" : 111,
  65  |     "depositpaid" : true,
  66  |     "bookingdates" : {
  67  |         "checkin" : "2018-01-01",
  68  |         "checkout" : "2019-01-01"
  69  |     },
  70  |     "additionalneeds" : "Breakfast and Lunch"
  71  | }
  72  | 
  73  |     const token = await getToken(request)
  74  |     const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
  75  |         {
  76  |             headers:{'Content-Type': 'application/json',
  77  |                 'Accept':'application/json',
  78  |                 'Cookie':`token=${token}`
  79  |             },
  80  |             data:authData
  81  |         }
  82  |         
  83  |     )
> 84  |     const responseJSON = await response.json()
      |                          ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  85  |     console.log(responseJSON)
  86  |     console.log("Update booking status is "+ response.status())
  87  | 
  88  | })
  89  | 
  90  | 
  91  | //partial update
  92  | test('Patch Partial Update Booking', async({request})=>{
  93  | 
  94  |     const authData = {
  95  |     "firstname" : "Darshan",
  96  |     "lastname" : "Aneesh"
  97  | }
  98  |     const token = await getToken(request)
  99  |     const response = await request.patch("https://restful-booker.herokuapp.com/booking/2960",
  100 |         {
  101 |             headers:{'Content-Type': 'application/json',
  102 |                 'Accept':'application/json',
  103 |                 'Cookie':`token=${token}`
  104 |             },
  105 |             data:authData
  106 |         }
  107 |         
  108 |     )
  109 |     const responseJSON = await response.json()
  110 |     console.log(responseJSON)
  111 |     console.log("Partial Update Booking status is "+ response.status())
  112 | })
  113 | 
  114 | //delete
  115 | test('Delete Booking',async({request})=>{
  116 | 
  117 | const token = await getToken(request)
  118 | const response = await request.delete("https://restful-booker.herokuapp.com/booking/2960",
  119 | 
  120 |     {
  121 |         headers:{'Content-Type':'application/json',
  122 |         'Cookie':`token=${token}`
  123 |     }
  124 |     }
  125 | )
  126 | 
  127 | console.log("Delete status is "+ response.status())
  128 | 
  129 |     })
```