const{test, expect}=require('@playwright/test')

test('File Upload Test',async function({page}){  
await page.goto('https://www.rahulshettyacademy.com/AutomationPractice/')
//const filePath = "C:\\Users\\Samreen Siddiqui\\OneDrive\\Desktop\\Jobs.txt"
//await page.setInputFiles('#uploadFile',filePath)
//await expect(page.locator('#uploadedFilePath')).toContainText('Jobs.txt')
})