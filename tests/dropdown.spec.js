
const {test,expect} = require('@playwright/test')
test('dropdown test',async function({page}){
    await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/')
  /*  await page.locator('#dropdown-class-example').selectOption('option2')
    await expect(page.locator('#dropdown-class-example')).toHaveValue('option2')
    await page.locator('#dropdown-class-example').selectOption('option3')
    await expect(page.locator('#dropdown-class-example')).toHaveValue('option3')
 const values=await page.locator('#dropdown-class-example').textContent()
 console.log(values)
await expect(values.includes("Option1")).toBeTruthy()
*/
let state = await page.$('#dropdown-class-example') 
let options = await state.$$('option')
    for(let i=0;i<options.length;i++){
        let text = await options[i].textContent()
        console.log(text)
        if(text.includes("Option2")){
            console.log("Found Option2")
            break
        }
    }
})