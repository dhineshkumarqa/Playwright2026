import {expect, test} from '@playwright/test';

test('screenshot',async ({page}) => 
{
    await page.goto('https://www.viki.com/');
    await page.locator("//a[text()='Categories']").screenshot({path:'locator.png'})
    await page.screenshot({path: 'Apiscreeenshot.png'})
})

test('visual testing', async({page})=>
{
    await page.goto('https://eventhub.rahulshettyacademy.com/')
    expect(await page.screenshot()).toMatchSnapshot({path: 'flipkart.png'})
})