import {test,expect} from '@playwright/test'

test('practcing dialog alert', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

     page.once('dialog', dialog => dialog.accept())
     await page.locator("//input[@id='alertbtn']").click()

     page.once('dialog', async dialog =>{
        const oncedialog = dialog.message()
        console.log(oncedialog)
        await expect(oncedialog).toContain("Hello , Are you sure you want to confirm?")
        dialog.dismiss()
    });

    await page.locator("#confirmbtn").click();
})