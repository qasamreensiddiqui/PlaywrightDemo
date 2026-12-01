const {test, expect} =require('@playwright/test')
test('Handle windows',async({browser}) =>{
    browser = await browser.newContext()
    const page = await browser.newPage()
    await page.goto('https://freelance-learn-automation.vercel.app/login')
    const [newPage] =  await Promise.all([
        browser.waitForEvent('page'),
        page.locator("(//a[contains(@href, 'facebook')])[1]").click()
    ])
    await newPage.locator("(//input[@name='email'])[2]").fill("test@example.com")
    await page.pause() 
    await newPage.locator("(//input[@name='pass'])[2]").fill("password")
    await page.waitForTimeout(3000)
    await page.locator("//input[contains(@name, 'email1')]").click()
    await page.waitForTimeout(3000)
    //close second tab
    await newPage.close()
    
})