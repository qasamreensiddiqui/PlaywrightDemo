const {test, expect}=require('@playwright/test')
const loginPage = require('../Pages/LoginPage')
const HomePage = require('../pages/HomePage')

test('login test',async({page})=>{
    const login = new loginPage(page)
    const home = new HomePage(page)
    await page.goto('https://freelance-learn-automation.vercel.app/login')
    await login.loginToApplication("admin@gmail.com", "admin123")
    await home.verifyHomePage()
    await login.logoutFromApplication()
    await login.verifySignInPage()
});