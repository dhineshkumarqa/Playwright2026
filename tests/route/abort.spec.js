import { test } from '@playwright/test';

test(' @Api Block catalogue API', async ({ page }) => {

    await page.route('**/store/catalog**', async (route) => {
    await route.abort();
    });
    await page.goto('https://testheon.com/practice/apps/ecommerce/');

    await page.pause();
});

test('@Api block the images', async({page}) =>
{
    await page.route('**/images/**', async route=>
    {
        await route.abort()
    })
    await page.goto('https://testheon.com/practice/apps/ecommerce/');
    await page.pause();

})