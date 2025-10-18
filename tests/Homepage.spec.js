const{test,expect}=require('@playwright/test')

test('homepage',async({page})=>{
    await page.goto("https://www.google.com")
    let pagetitle=page.title()
    
    await expect(page).toHaveTitle('Google')
    await page.close()

})