import {test,expect} from '@playwright/test'

test('practcing frame', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const frame = page.frameLocator("#courses-iframe");
    await page.locator("li a[href*='lifetime-access']:visible").first().click();
    const frameletter =  page.locator("//div[@class='text']//h2").textContent();
    console.log(frameletter.split(" ")[1])

})

//failing