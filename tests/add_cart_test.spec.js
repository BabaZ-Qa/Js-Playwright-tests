const {test,expect} = require("@playwright/test")

test("Verify that User can add product to the Shopping Cart", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("(//li/a[contains(text(),'Apparel & Shoes')])[1]").click();
    await page.locator("//h2/a[text()='Blue Jeans']").click();
    await page.locator("//input[contains(@id,'add-to-cart')]").click();
    await page.locator("p.content a").click();
    await expect(page.locator("td.product a")).toHaveText("Blue Jeans");

})