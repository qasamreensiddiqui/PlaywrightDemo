const{test, expect}=require('@playwright/test')
test('Keyboard Test',async function({page}){
   await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/')
   await page.locator('#autocomplete').type('ind', {delay:100})
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Backspace')
    await page.waitForTimeout(2000)
    const options=await page.locator('.ui-menu-item div').allTextContents()
    console.log(options)
    // await page.goto("https://www.google.com/")
    // await page.getByPlaceholder('Ask Google').fill('Samreen Siddiqui')
    // await page.keyboard.press('ArrowLeft')
    // await page.keyboard.down('shift')
    // for(let i=0;i<6;i++){
    //     await page.keyboard.press('backspace')
    // }
    // await page.keyboard.up('shift')
})
