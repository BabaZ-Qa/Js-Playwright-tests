import {test,expect} from "@playwright/test"

test("Ensure that User can add product to the Wishlist", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("(//a[contains(text(),'Apparel & Shoes')])[1]").click();
    await page.locator("//a[text()='Blue and green Sneaker']").click();
    await page.locator("//input[contains(@id,'add-to-wishlist')]").click();
    await page.locator("//a[text()='wishlist']").click();
    await expect(page.locator("//a[text()='Blue and green Sneaker']")).toBeVisible();
    await expect(page.locator("//a[text()='Blue and green Sneaker']")).toHaveText("Blue and green Sneaker");

})