import {test, expect} from "@playwright/test";

test('frames practice', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const frame = await page.frameLocator("#courses-iframe");
    await frame.locator("//ul[@class='navigation clearfix']//following-sibling::a").first().click();
    const newpage = await frame.locator("//div[@class='row clearfix']//following::h2//span").textContent();
    console.log(newpage);
    await expect(newpage).toEqual("13,522");
    // console.log(newpageArray);
})