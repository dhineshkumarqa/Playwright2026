import {test,expect} from '@playwright/test';

test('playwright in buildlocators', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //await page.getByLabel('Check me out if you Love IceCreams!').scrollIntoViewIfNeeded();
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await expect(page.getByLabel('Check me out if you Love IceCreams!')).toBeChecked();

    //dropdown
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByLabel("Gender").selectOption("Female");

    //radio button
    await page.getByLabel('Employed').check();
    await expect(page.getByLabel('Employed')).toBeChecked();

    //enter test in input field
    await page.locator("//input[@name='name']").first().fill("Dhinesh kumar");
    await expect(page.locator("//input[@name='name']").first()).toHaveValue("Dhinesh kumar");

    await page.getByRole('button', { name: 'Submit' }).click();

    await page.getByText('Success! The Form has been submitted successfully!').waitFor();
    await expect(page.getByText('Success! The Form has been submitted successfully!')).toBeVisible();

    await page.getByRole('link', {name:'Shop'}).click();

    await page.locator("app-card").filter({hasText: "Nokia Edge"}).getByRole('button').click();
   
})