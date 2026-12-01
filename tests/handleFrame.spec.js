const {test, expect} =require('@playwright/test')
test('Handle frame',async({page}) =>{
    await page.goto('https://docs.oracle.com/javase/8/docs/api/')
    await page.frameLocator('//frame[@name="classFrame"]').locator('a:has-text("java.applet")').click()
    //await page.locator('a:has-text("java.applet")').click() this wont work as the element is inside the frame so we need to handle the frame first
  await page.pause() // this will pause the test and open the playwright inspector so we can see what is happening in the browser  
})