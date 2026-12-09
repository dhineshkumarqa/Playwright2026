import {expect} from '@playwright/test';
import {testdata} from './fixtures/testdatafixture';

testdata('using fixtures filling the data', async({page,customized})=>
{
     await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill(customized.username);
    await page.getByPlaceholder('Password').fill(customized.password);
    await page.getByRole('button', {name : 'Login'}).click();

    const productpagetitel = await page.locator("//span[@data-test = 'title']").textContent();
    expect(productpagetitel).toBe(customized.expectedTitle)
})
