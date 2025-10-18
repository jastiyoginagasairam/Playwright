import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/Loginpage'
import { Homepage } from '../pages/Homepage'
import { Cartpage } from '../pages/Cartpage'
test('test',async({page})=>{
    const login=new Loginpage(page)
    await login.gotoLoginpage('https://www.saucedemo.com/v1/')
    await login.login('standard_user','secret_sauce')
    await page.waitForTimeout(5000)


    const home =new Homepage(page)
    await home.addproducttocart("Sauce Labs Backpack")
    await page.waitForTimeout(5000)
    await home.gotocart()


    const cart=new Cartpage(page)
    
    
    await cart.filldetails("sai","ram","500032")
    
}
)