import {test,expect} from '@playwright/test';
import dataset from './Utlis/Testdata.json' with { type: 'json' };

test('automate using external data', async ({ page })=>
{
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill(dataset.username);
    await page.getByPlaceholder('Password').fill(dataset.password);
    await page.getByRole('button', {name : 'Login'}).click();

    const productpagetitel = await page.locator("//span[@data-test = 'title']").textContent();
    expect(productpagetitel).toBe(dataset.expectedTitle)
})