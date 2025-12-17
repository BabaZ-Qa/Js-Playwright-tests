import {test, expect} from "@playwright/test"

test.describe("Login Tests", ()=>{
    test.beforeEach(async ({page}) =>{
        await page.goto("https://practicetestautomation.com/practice-test-login/")
    })
    test("With Invalid Username", async ({page}) =>{
        await page.getByLabel("username").fill("hsdf")
        await page.getByLabel("password").fill("Password123")
        await page.getByRole("button", {id: "submit"}).click()
        await expect(page.locator("div#error")).toHaveText("Your username is invalid!");
    })

    test("With Invalid Password", async ({page}) =>{
        await page.getByLabel("username").fill("student")
        await page.getByLabel("password").fill("dgsd")
        await page.getByRole("button", {id: "submit"}).click()
        await expect(page.locator("div#error")).toHaveText("Your password is invalid!");


    })

    test("With Valid Credentials", async({page}) =>{
        await page.getByLabel("username").fill("student")
        await page.getByLabel("password").fill("Password123")
        await page.getByRole("button", {id: "submit"}).click()
        await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully");
        
    })
})