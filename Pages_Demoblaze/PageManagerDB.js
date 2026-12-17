import { SignupPage } from "./SignupPage.js"
import { LoginPageDB } from "./LoginPageDB.js"
import { HomePageDB } from "./HomePageDB.js"

export class PageManagerDB{
    constructor(page)
    {
        this.page = page
        this.signuppage = new SignupPage(page)
        this.loginpageDB = new LoginPageDB(page)
        this.homepageDB = new HomePageDB(page)
    }

    getSignupPage()
    {
        return this.signuppage
    }

    getLoginPageDB()
    {
        return this.loginpageDB
    }

    getHomePageDB()
    {
        return this.homepageDB
    }
}
