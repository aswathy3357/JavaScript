export async function getToken(request)
{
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
    return responseJSON.token
}

/*export async function getBookingID(request)
{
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
    const bookingJSON = await response.json()
    return bookingJSON.bookingid
}*/