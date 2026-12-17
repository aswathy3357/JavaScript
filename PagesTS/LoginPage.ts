import {expect, Locator, Page} from "@playwright/test"
export class LoginPage{

    page:Page
    username:Locator
    password:Locator
    loginBtn:Locator
    errorMsg:Locator
    burgerMenu:Locator
    logoutLink:Locator

    constructor(page:Page)
    {   
        this.page = page
        this.username = page.locator("#user-name") 
        this.password = page.locator("#password")
        this.loginBtn = page.locator("#login-button")
        this.errorMsg = page.locator('[data-test="error"]')
        this.burgerMenu = page.locator('#react-burger-menu-btn')
        this.logoutLink = page.locator('#logout_sidebar_link')
    }

    async navigatePage()
    {
        await this.page.goto("https://www.saucedemo.com")
    }

    async validateWrongPassword(validUsername:string,invalidPwd:string)
      {
        //wrong password
        await this.page.reload()
        await this.username.fill(validUsername)
        await this.password.fill(invalidPwd)
        await expect(this.errorMsg).not.toBeVisible();//error invisible
        await this.loginBtn.click()
        await expect(this.errorMsg).toBeVisible();//error visible
        const errorText = await this.errorMsg.textContent();
        await expect (this.errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
        await expect(errorText).toContain("Username and password do not match")
        //await page.waitForTimeout(1000)
      }

        async validateWrongUserName(invalidUsername:string,validPwd:string)
        {
        //wrong username
          await this.page.reload()
          await this.username.fill(invalidUsername)
          await this.password.fill(validPwd)
          await expect(this.errorMsg).not.toBeVisible();//error invisible
          await this.loginBtn.click()
          await expect(this.errorMsg).toBeVisible();//error visible
          const errorText2 = await this.errorMsg.textContent();
          await expect (this.errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
          await expect(errorText2).toContain("Username and password do not match")
          //await page.waitForTimeout(1000)
        }

    async validateWrongUserNameAndPassword(invalidUsername:string,invalidPwd:string){
    //wrong username and password
        await this.page.reload()
        await this.username.fill(invalidUsername)
        await this.password.fill(invalidPwd)
        await expect(this.errorMsg).not.toBeVisible();//error invisible
        await this.loginBtn.click()
        await expect(this.errorMsg).toBeVisible();//error visible
        const errorText3 = await this.errorMsg.textContent();
        await expect (this.errorMsg).toHaveText("Epic sadface: Username and password do not match any user in this service")
        await expect(errorText3).toContain("Username and password do not match")
        //await page.waitForTimeout(1000)
    }

      async validateNoUserName(validPwd:string)
      {
            //no username
            await this.page.reload()
            await this.password.fill(validPwd)
            await expect(this.errorMsg).not.toBeVisible();//error invisible
            await this.loginBtn.click()
            await expect(this.errorMsg).toBeVisible();//error visible
            const errorText4 = await this.errorMsg.textContent();
            await expect (this.errorMsg).toHaveText("Epic sadface: Username is required")
            await expect(errorText4).toContain("Username is required")
            //await page.waitForTimeout(1000)
      }

      async validateNoPassword(validUsername:string)
      {
         //no password
          await this.page.reload()
          await this.username.fill(validUsername)
          await expect(this.errorMsg).not.toBeVisible();//error invisible
          await this.loginBtn.click()
          await expect(this.errorMsg).toBeVisible();//error visible
          const errorText5 = await this.errorMsg.textContent();
          await expect (this.errorMsg).toHaveText("Epic sadface: Password is required")
          await expect(errorText5).toContain("Password is required")
          //await page.waitForTimeout(1000)
      }

      async validateNoUserNameAndPassword()
      {
         //no username and no password
        await this.page.reload()
        await expect(this.errorMsg).not.toBeVisible();//error invisible
        await this.loginBtn.click()
        await expect(this.errorMsg).toBeVisible();//error visible
        const errorText6 = await this.errorMsg.textContent();
        await expect (this.errorMsg).toHaveText("Epic sadface: Username is required")
        await expect(errorText6).toContain("Username is required")
        //await page.waitForTimeout(1000)
      }

      async validateCorrectUserNameAndPassword(validUsername:string,validPwd:string)
      {
        //correct username and password
          await this.page.reload()
          await this.username.fill(validUsername)
          await this.password.fill(validPwd)
          await this.page.waitForTimeout(1000)
          await this.loginBtn.click()
      }

      async logout()
      {    
        await this.burgerMenu.click()
        await this.logoutLink.click()
        await expect(this.page).toHaveURL("https://www.saucedemo.com/")
      }

}