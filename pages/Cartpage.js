exports.Cartpage=class Cartpage{
    constructor(page){
        this.page=page
        this.fnameinput="//input[@id='first-name']"
        this.lnameinput="//input[@id='last-name']"
        this.zcodeinput="//input[@id='postal-code']"
        this.continue="//input[@value='CONTINUE']"
        this.finish="//a[@class='btn_action cart_button']"

    }
    
    async filldetails(fname,lname,zcode){
        await this.page.locator(this.fnameinput).fill(fname)
        await this.page.locator(this.lnameinput).fill(lname)
        await this.page.locator(this.zcodeinput).fill(zcode)
        await this.page.locator(this.continue).click()
    
        await this.page.locator(this.finish).click()

    }
   
}