import {Given, When, Then, setDefaultTimeout} from '@cucumber/cucumber'
import { PageManager } from '../../Pages/PageManager.js';

Given('user is navigated to the Ecommerce Website',{timeout:5000}, async function () {
    
    this.loginPage = this.pageManager.getLoginPage()
    await this.loginPage.navigatePage()

});


When ('login with valid {string} and invalid {string}', async function (validUname, invalidPwd) {

    await this.loginPage.validateWrongPassword(validUname, invalidPwd)

});

Then('verify invalid password error message is displayed', function () {
  console.log("Invalid password entered.")
});


When ('login with invalid {string} and valid {string}', async function (invalidUname, validPwd) {

    await this.loginPage.validateWrongUserName(invalidUname, validPwd)

});

Then('verify invalid username error message is displayed', function () {
  console.log("Invalid username entered.")
});


When('login with no username and valid {string}', async function (validPwd) {

    await this.loginPage.validateNoUserName(validPwd)

});

Then('verify no user name error message is displayed', function () {

    console.log("No username entered")

});


When('login with valid {string} and no password', async function (validUname) {
 
   await this.loginPage.validateNoPassword(validUname)

});

Then('verify no password error message is displayed', function () {
    
    console.log("No password entered")

});