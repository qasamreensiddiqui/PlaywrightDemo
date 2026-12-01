const{test, expect}=require('@playwright/test')
test('mouse hover test',async function({page}){
    await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/')
    await page.locator('#mousehover').hover({force: true})
})