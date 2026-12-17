# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\postCreateToken.spec.js >> Patch Partial Update Booking
- Location: tests\APITesting\postCreateToken.spec.js:86:6

# Error details

```
SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
```

# Test source

```ts
  3   | import { getToken } from '../../Utils/AuthHelper.js';
  4   | 
  5   | test('Post Create Token', async({request})=>{
  6   | 
  7   |     const authData = {
  8   |     "username" : "admin",
  9   |     "password" : "password123"
  10  |     }
  11  | 
  12  |     const response = await request.post("https://restful-booker.herokuapp.com/auth",
  13  |         {
  14  |             headers:{'Content-Type': 'application/json'},
  15  |             data:authData
  16  |         }
  17  |     )
  18  | 
  19  |     const responseJSON = await response.json()
  20  |     console.log(responseJSON)
  21  | 
  22  |     expect (responseJSON.token).not.toBeNull()
  23  | })
  24  | 
  25  | //create
  26  | 
  27  | test('Post Create Booking', async({request})=>{
  28  | 
  29  |      const authData = {
  30  |     "firstname" : "Aswathy",
  31  |     "lastname" : "Prameela",
  32  |     "totalprice" : 111,
  33  |     "depositpaid" : false,
  34  |     "bookingdates" : {
  35  |         "checkin" : "2018-01-01",
  36  |         "checkout" : "2019-01-01"
  37  |     },
  38  |     "additionalneeds" : "Breakfast"
  39  | }
  40  | 
  41  |     const response = await request.post("https://restful-booker.herokuapp.com/booking",
  42  |         {
  43  |             headers:{'Content-Type': 'application/json'},
  44  |             data:authData
  45  |         }
  46  |         
  47  |     )
  48  |     const responseJSON = await response.json()
  49  |     console.log(responseJSON)
  50  | 
  51  | })
  52  | //update
  53  | 
  54  | test('Put Update Booking', async({request})=>{
  55  | 
  56  |     const authData = {
  57  |     "firstname" : "Aneesh",
  58  |     "lastname" : "Mohanan",
  59  |     "totalprice" : 111,
  60  |     "depositpaid" : true,
  61  |     "bookingdates" : {
  62  |         "checkin" : "2018-01-01",
  63  |         "checkout" : "2019-01-01"
  64  |     },
  65  |     "additionalneeds" : "Breakfast and Lunch"
  66  | }
  67  | 
  68  |     const token = await getToken(request)
  69  |     const response = await request.put("https://restful-booker.herokuapp.com/booking/1979",
  70  |         {
  71  |             headers:{'Content-Type': 'application/json',
  72  |                 'Accept':'application/json',
  73  |                 'Cookie':`token=${token}`
  74  |             },
  75  |             data:authData
  76  |         }
  77  |         
  78  |     )
  79  |     const responseJSON = await response.json()
  80  |     console.log(responseJSON)
  81  | 
  82  | })
  83  | 
  84  | 
  85  | //partial update
  86  | test.only('Patch Partial Update Booking', async({request})=>{
  87  | 
  88  |     const authData = {
  89  |     "firstname" : "Darshan",
  90  |     "lastname" : "Aneesh"
  91  | }
  92  |     const token = await getToken(request)
  93  |     const response = await request.patch("https://restful-booker.herokuapp.com/booking/210",
  94  |         {
  95  |             headers:{'Content-Type': 'application/json',
  96  |                 'Accept':'application/json',
  97  |                 'Cookie':`token=${token}`
  98  |             },
  99  |             data:authData
  100 |         }
  101 |         
  102 |     )
> 103 |     const responseJSON = await response.json()
      |                          ^ SyntaxError: Unexpected token 'M', "Method Not Allowed" is not valid JSON
  104 |     console.log(responseJSON)
  105 | })
  106 | 
  107 | //delete
  108 | test('Delete Booking',async({request})=>{
  109 | 
  110 | const token = await getToken(request)
  111 | const response = await request.delete("https://restful-booker.herokuapp.com/booking/210",
  112 | 
  113 |     {
  114 |         headers:{'Content-Type':'application/json',
  115 |         'Cookie':`token=${token}`
  116 |     }
  117 |     }
  118 | )
  119 | 
  120 | console.log("Delete status is "+ response.status())
  121 | 
  122 |     })
```