import {test,expect} from '@playwright/test'

test('practice alert',async ({page}) =>
{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts?utm_source=chatgpt.com");

    await page.getByRole('button',{name : 'Click for JS Alert'}).click()

    await page.pause()

    page.once('dialog', async dialog =>
    { 
        await dialog.accept();
    })
})