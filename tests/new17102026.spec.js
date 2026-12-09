import {test,expect} from '@playwright/test';

test('new playwright functionality examples', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://www.google.com")

    await page.goBack();
    await page.goForward();
    await page.goBack();

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden();
    
    // page.on('dialog', dialog => dialog.accept());
    // await page.locator("#confirmbtn").click();

    page.on('dialog', dialog => {
        console.log(dialog.message())
        dialog.accept();
    });

    await page.locator("#confirmbtn").click();

    //hover
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole('button', {name: 'Point Me'}).hover();
    await page.locator("//div[@class='dropdown-content']").first().click();
    await page.getByRole("button", {name:'Copy Text'}).dblclick();

})