import  {test,expect} from '@playwright/test';

test('playwright windows handler', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://speedwaytech.co.in/playwrightMultipleWindows.html');

    const [newpage] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('button',{name:'Open Playwright Window'}).nth(0).click(),
    ])

    console.log(await newpage.url())
    console.log(await newpage.title());


    await expect(newpage.getByRole('link', { name: 'Get started' })).toBeVisible();
});