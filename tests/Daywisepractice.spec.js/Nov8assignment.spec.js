import {test, expect} from '@playwright/test';

test('dropdown', async ({page}) => 
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/?utm_source=chatgpt.com");
    await page.locator('#dropdown-class-example').selectOption('option2');
    await expect(page.locator('#dropdown-class-example')).toHaveValue('option2');
})

test('login page in banking application', async ({page}) =>
{
    await page.goto("https://sqatools.in/dummy-banking-website/?utm_source=chatgpt.com#/");

    await expect(page).toHaveTitle("Dummy Banking Website For Automation Testing Practice | SQA Tools");

    await page.locator('#login-cid').fill('100001');
    await page.locator('#login-password').fill('Bank@123');

    const captcha = await page.locator('#captcha-question').textContent();

    console.log(captcha);

    const operator = captcha.match(/[\+\-\*\/]/)[0];
    
    const number  = captcha.match(/\d+/g);

    const result = Number(number[0]);
    const result2 = Number(number[1]);


    let finalresult;

    switch(operator)
    {
        case '+':
            finalresult = result + result2;
            break;
        case '-':
            finalresult = result - result2;
            break;
        case '*':
            finalresult = result * result2;
            break;
        case '/':
            finalresult = result / result2;
            break;
        default:
            console.log("Invalid operator");
            break;
    }

    await page.locator('#login-captcha').fill(finalresult.toString());
    await page.locator('#login-btn').click();

    await page.locator('#login-otp').fill('123456');
    await page.locator('#otp-btn').click();
    const dashboard = await page.locator("//div[@class='sb-between']//h2").textContent();
    await expect(dashboard).toBe("Account summary");
})