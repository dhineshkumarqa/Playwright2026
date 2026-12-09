import {test,expect} from '@playwright/test';
import datasetmultiple from './Utlis/Multipletestdata.json' with { type: 'json' };
for(const data of datasetmultiple)
{
test(`automate using external data ${data.productname}`, async ({ page })=>
{
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill(data.username);
    await page.getByPlaceholder('Password').fill(data.password);
    await page.getByRole('button', {name : 'Login'}).click();

    const product = await page.locator(".inventory_item").filter({hasText: `${data.productname}`}).getByRole('button',{name:'Add to cart'})
    await expect(product).toBeVisible();
    await product.click();
})
}