import {test, expect} from '@playwright/test';
test.describe.configure({mode: 'serial'})
test('textbox practice', async ({page})=>
{

    await page.goto("https://demoqa.com/text-box");
    const fullname  = await page.getByPlaceholder('Full Name');
    await fullname.fill('dhinesh');

    const email = await page.getByPlaceholder("name@example.com");
    await email.fill('emairt@gmail.com');

    const cuurentaddress = await page.locator("//textarea[@id='currentAddress']");
    await cuurentaddress.fill('chennai');

    const permanentaddress = await page.locator("//textarea[@id='permanentAddress']");
    await permanentaddress.fill('chennai');

    await page.getByRole('button', {name:' Submit'}).click();

})

test('checkbox practice', async ({page}) => 
{
   await page.goto("https://demoqa.com/checkbox");
   await page.locator(".rc-tree-switcher").click();

   const check_1 = page.getByRole('checkbox', {name:'Home'})
   await check_1.check();
   await expect(check_1).toBeChecked();
   
   const check_2 = page.getByRole('checkbox', {name:'Desktop'})
   await check_2.check();
   await expect(check_2).toBeChecked();

   const check_3 = page.getByRole('checkbox', {name:'Documents'})
   await check_3.check();
   await expect(check_3).toBeChecked();

   const check_4 = page.getByRole('checkbox', {name:'Downloads'})
   await check_4.check();
   await expect(check_4).toBeChecked();

})

test('windows handling', async ({browser}) =>
{
   const context = await browser.newContext();
   const page = await context.newPage();
   
   await page.goto('https://vinothqaacademy.com/multiple-windows/');

   const [newpage1] = await Promise.all([
    context.waitForEvent('page'),
    await page.locator("//button[@name='newbrowserwindow123']").click(),
   ])

   const name = await newpage1.getByPlaceholder('Name').first();
   await name.fill('dhinesh')
  await expect(name).toHaveValue('dhinesh');

})

