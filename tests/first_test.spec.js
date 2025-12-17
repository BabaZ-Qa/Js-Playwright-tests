const {test,expect} =  require('@playwright/test');

test("Should have title", async ({page}) =>{
    await page.goto("https://www.youtube.com/")
    await expect(page).toHaveTitle("YouTube")
})

test("Title is shown", async ({page}) =>{
    await page.goto("https://demowebshop.tricentis.com/")
    await expect(page).toHaveTitle("Demo Web Shop")

})



test("Has title", async ({page})=>{
    await page.goto("https://www.fotmob.com/en")
    await expect(page).toHaveTitle("FotMob - Football Live Scores")
})








