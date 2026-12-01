//taking  data from json file and using it in the test
const {test, expect}=require('@playwright/test')
const testData = JSON.parse(JSON.stringify(require('../testData.json')))
test('login test', async ({page}) => {
    await page.goto('https://freelance-learn-automation.vercel.app/login');
   // await page.getByPlaceholder('Email').fill(testData.email);
    // await page.getByPlaceholder('Email').fill(testData.address.street) to access street name
     await page.getByPlaceholder('Email').fill(testData.interests[1]) //to access interest appium
    await page.getByPlaceholder('Password').fill(testData.password)
   // await page.getByText('Sign in').click();
});

test('multiple login test', async ({page}) => {
    await page.goto('https://freelance-learn-automation.vercel.app/login');
   // await page.getByPlaceholder('Email').fill(testData.email);
    // await page.getByPlaceholder('Email').fill(testData.address.street) to access street name
     await page.getByPlaceholder('Email').fill(testData.interests[1]) //to access interest appium
    await page.getByPlaceholder('Password').fill(testData.password)
   // await page.getByText('Sign in').click();
});