exports.Homepage=class Homepage{
    constructor(page){
        this.page=page
        this.productlist="//*[contains(@class,'inventory_list')]//div//div//a"
        this.addtocartbtn="//button[@class='btn_primary btn_inventory']"
        this.cart="//*[name()='path' and contains(@fill,'currentCol')]"
        this.chkbtn="//a[@class='btn_action checkout_button']"
    }

    async addproducttocart(prodctname){
        const productlist=await this.page.$$(this.productlist)
        for (const product of productlist){
            if(prodctname===await product.textContent()){
                await product.click()
                break;
            }
        }

        await this.page.locator(this.addtocartbtn).click()

     
        
    }

    async gotocart(){
        await this.page.locator(this.cart).click()
        
        await this.page.locator(this.chkbtn).click()
    }
}