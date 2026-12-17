import {test,expect} from '@playwright/test';
import { SignupPage } from '../Pages_Demoblaze/SignupPage';
import { PageManagerDB } from '../Pages_Demoblaze/PageManagerDB';
import { LoginPageDB } from '../Pages_Demoblaze/LoginPageDB';
import { HomePageDB } from '../Pages_Demoblaze/HomePageDB';
import testData from "../Utils/TestDataDB.json" with {"type":"json"}

for (const obj of testData)
{
test(`Demoblaze Test ${obj.TCID}`,async({page})=>{

    test.setTimeout(50000);
    
    const pageManagerDB = new PageManagerDB(page)
    const signupPage = pageManagerDB.getSignupPage()
    const loginPageDB = pageManagerDB.getLoginPageDB()
    const homePageDB = pageManagerDB.getHomePageDB()
    

///////////SIGNUP TEST CASES////////////////////////////////////
    await signupPage.signupSuccess(obj.newusername,obj.newpassword)
    await signupPage.signupClose(obj.newusername,obj.newpassword)
/////////////////////////////////////////////////////

/////////LOGIN TEST CASES//////////////////////////////////////
    await loginPageDB.validateValidCredentials(obj.validuname,obj.validpwd)
    await loginPageDB.validateInvalidUsernameAndValidPwd(obj.invaliduname,obj.validpwd)
    await loginPageDB.validateValidUsernameAndInvalidPwd(obj.validuname,obj.invalidpwd)
    await loginPageDB.validateInvalidUsernameAndInvalidPwd(obj.invaliduname,obj.invalidpwd)
///////////////////////////////////////////////////////////////////

///////////////////////ADD PRODUCT TO CART/////////////////////////
await homePageDB.addProductToCart(obj.validuname,obj.validpwd,obj.myProduct)
/////////////////////////////////////////////////////////////////
})
}