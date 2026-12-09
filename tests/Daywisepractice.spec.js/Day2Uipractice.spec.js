import {test,expect} from 'playwright/test';

test('playwright global waitcustomization', async ({page}) =>
{  
    const slowexpect = expect.configure({timeout : 3000})
    await page.goto("https://demoqa.com/text-box");
    const fullname = await page.getByPlaceholder('Full Name');
    await fullname.fill('dhinesh');
    const enterusername = await fullname.inputValue();
    console.log(enterusername)
    await slowexpect(fullname).toHaveValue('dhinesh');

    await page.pause(3000)
    
})