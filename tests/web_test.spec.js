import {test,expect} from '@playwright/test'
test.describe("Login Tests", () =>{
    test.beforeEach(async ({page}) =>{
        page.goto("https://demowebshop.tricentis.com/apparel-shoes")
    })
    test("With Invalid Username", async ({page}) =>{
        await page.pause()
        await page.getByText("Blue and green Sneaker").click();
        const productPrice = page.getByText("11.00", {exact: false})
        await expect(productPrice).toBeVisible();
        await expect(productPrice).toHaveText("11.00");
    })
})
