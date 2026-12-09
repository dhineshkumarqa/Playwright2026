import {test, expect} from '@playwright/test';


test('demo test', async ({ browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com/');
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
})

test('demo test 1', async({page}) =>
{ 
    //making the a varibale for the locators for the resusability and maintainability of the code
    const userName = page.locator("//input[@id='username']");
    const password = page.locator("//input[@id='password']");
    const signInBtn = page.locator("//input[@id='signInBtn']");

    //loging in to the website and checking the error message for the wrong credentials and then logging in with the correct credentials and printing the text of the links on the page
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await userName.fill("rahul");
    await password.fill("learning");
    await signInBtn.click();
    const textContent = await page.locator("[style*=block]").textContent();
    console.log(textContent);
    expect(textContent).toContain("Incorrect");

    //clearing the text fields and filling them with the correct credentials and clicking on the sign in button
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("");
    await password.fill("Learning@830$3mK2");
    await signInBtn.click();

    //printing the text of the links on the page
    console.log(await page.locator("//div[@class='card-body']//a").first().textContent());

    console.log(await page.locator("//div[@class='card-body']//a").nth(1).textContent());


})

test('practice test', async({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    await page.locator("//input[@id='userEmail']").fill("dhinesh.kumar.ia14@gmail.com")
    await page.locator("//input[@id='userPassword']").fill("Sdk14secure@");

    await page.locator("//input[@id='login']").click();

    console.log(await page.locator("//div[@class='card-body']//b").first().textContent());
})



test("uielements test", async({page})=>
{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

   //verify the page title
   await expect(page).toHaveTitle("Practice Page");

   //check and check the radio button
   let radiobtn = page.locator("//input[@name='radioButton']");
   await radiobtn.first().check();

   //assertion
   const ischeckradiobtn = await radiobtn.first().isChecked();
   console.log(ischeckradiobtn);
   await expect(radiobtn.first()).toBeChecked();

   //dropdown selection
   let dropdown = page.locator("//select[@name='dropdown-class-example']");
   await dropdown.selectOption("option2");

   //assertion

   let inputvalue = await dropdown.inputValue();
   await expect(inputvalue).toBe("option2");

  //checkbox selection
  let checkbox = page.locator("//input[@id='checkBoxOption1']");
  await checkbox.check();

  //assertion
  await expect(checkbox).toBeChecked();
})

test("childwindow test", async({browser})=>
{
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto("https://demoqa.com/browser-windows");

   //click the new tab 
   const clicknewtab =  page.locator("//button[@id='tabButton']");

   const [newpage] = await Promise.all(
    [
        context.waitForEvent('page'),
        clicknewtab.click(),
    ])

   const captureheading = await newpage.locator("//h1[@id='sampleHeading']").textContent();
   console.log(captureheading);

})