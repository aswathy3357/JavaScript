import {test,expect} from '@playwright/test';
import { create } from 'node:domain';
import { getToken } from '../../Utils/AuthHelper.js';


let bookingID;
//create token
test.skip('Post Create Token', async({request})=>{

    const authData = {
    "username" : "admin",
    "password" : "password123"
    }

    const response = await request.post("https://restful-booker.herokuapp.com/auth",
        {
            headers:{'Content-Type': 'application/json'},
            data:authData
        }
    )

    const responseJSON = await response.json()
    console.log(responseJSON)

    expect (responseJSON.token).not.toBeNull()
    console.log("Create token status is "+ response.status())
})

//create booking
test('Post Create Booking', async({request})=>{

     const authData = {
    "firstname" : "Aswathy",
    "lastname" : "Prameela",
    "totalprice" : 111,
    "depositpaid" : false,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}

    const response = await request.post("https://restful-booker.herokuapp.com/booking",
        {
            headers:{'Content-Type': 'application/json'},
            data:authData
        }
        
    )
    const responseJSON = await response.json()
    console.log(responseJSON)
    console.log("Create Booking status is "+ response.status())
    bookingID = responseJSON.bookingid
    //console.log(bookingID)

})

//update booking
test('Put Update Booking', async({request})=>{

    const authData = {
    "firstname" : "Aneesh",
    "lastname" : "Mohanan",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast and Lunch"
}

    const token = await getToken(request)
    const response = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {
            headers:{'Content-Type': 'application/json',
                'Accept':'application/json',
                'Cookie':`token=${token}`
            },
            data:authData
        }
        
    )
    const responseJSON = await response.json()
    console.log(responseJSON)
    console.log("Update booking status is "+ response.status())

})


//partial update
test('Patch Partial Update Booking', async({request})=>{

    const authData = {
    "firstname" : "Darshan",
    "lastname" : "Aneesh"
}
    const token = await getToken(request)
    const response = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingID}`,
        {
            headers:{'Content-Type': 'application/json',
                'Accept':'application/json',
                'Cookie':`token=${token}`
            },
            data:authData
        }
        
    )
    const responseJSON = await response.json()
    console.log(responseJSON)
    console.log("Partial Update Booking status is "+ response.status())
})

//delete
test('Delete Booking',async({request})=>{

const token = await getToken(request)
const response = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingID}`,

    {
        headers:{'Content-Type':'application/json',
        'Cookie':`token=${token}`
    }
    }
)

console.log("Delete status is "+ response.status())

    })