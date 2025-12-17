const {test,except} = require("@playwright/test")

test("Login test", async({page})=>{
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.pause()
    await page.locator('id=username').fill("student")
    await page.click('id=password')
    await page.locator('id=password').fill("Password123")
    await page.locator('id=submit').click();

})