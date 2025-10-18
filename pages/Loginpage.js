exports.Loginpage=class Loginpage{
    constructor(page){
        this.page=page;
        this.loginlink="//input[@id='login-button']"
        this.usernameinput="//input[@id='user-name']"
        this.passwordinput="//input[@id='password']"
        this.loginbutton="//input[@id='login-button']" 
    }
    async gotoLoginpage(link){
        await this.page.goto(link)

    }
    async login(username,password){
        await this.page.locator(this.loginlink).click()
        await this.page.locator(this.usernameinput).fill(username)
        await this.page.locator(this.passwordinput).fill(password)
        await this.page.locator(this.loginbutton).click()
    }
   
}