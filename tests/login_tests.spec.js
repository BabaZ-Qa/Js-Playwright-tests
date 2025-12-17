const {test,expect} = require("@playwright/test")
test.describe("Login Tests", ()=>{
    test("Login Test with invalid username", async({page})=>{
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator("id=username").fill("buzha")
        await page.locator("id=password").fill("Password123")
        await page.locator("id=submit").click()
        await expect(page.locator("id=error")).toHaveText("Your username is invalid!");
    })

    test("Login test with invalid password", async({page})=>{
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator("id=username").fill("student")
        await page.locator("id=password").fill("bsjd")
        await page.locator("id=submit").click()
        await expect(page.locator("id=error")).toHaveText("Your password is invalid!");
    })

    test("Login Test with valid credentials", async({page})=>{
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator("id=username").fill("student")
        await page.locator("id=password").fill("Password123")
        await page.locator("id=submit").click()
        await expect(page.locator("div.post-header h1")).toHaveText("Logged In Successfully");
    })
})