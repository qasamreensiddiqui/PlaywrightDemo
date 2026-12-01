const {test, expect} =require('@playwright/test')
test('Handle alerttest',async({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    await page.locator('button[onclick="jsAlert()"]').click()
    page.on('dialog',async dialog=>{
        console.log(dialog.message())
        await dialog.accept()
    })
})