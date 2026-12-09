import {test, expect} from '@playwright/test';

let webcontext;


test.beforeAll(async ({browser}) => 
{
    let context = await browser.newContext();
    let page = await context.newPage();
    let useremail = page.locator("//input[@id='userEmail']");
    let password = page.locator("//input[@id='userPassword']");
    let signInBtn = page.locator("#login");
    let product = page.locator(".card-body");

    let email = "dhinesh.kumar.ia14@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client");
    await expect(page).toHaveTitle("Let's Shop");
    
    await useremail.fill(email);
    await password.fill("Sdk14secure@");
    await signInBtn.click();

    await product.first().waitFor();

    await context.storageState({path: 'state.json'});
    webcontext = await browser.newContext({storageState:'state.json'});


})

test('Client application test', async () => {

    // let useremail = page.locator("//input[@id='userEmail']");
    // let password = page.locator("//input[@id='userPassword']");
    // let signInBtn = page.locator("//input[@id='login']");
    let page = await webcontext.newPage();
    let product = page.locator(".card-body");
    let productName = "ZARA COAT 3";
    // let email = "dhinesh.kumar.ia14@gmail.com";
     await page.goto("https://rahulshettyacademy.com/client");
    // await expect(page).toHaveTitle("Let's Shop");
    
    // await useremail.fill(email);
    // await password.fill("Sdk14secure@");
    // await signInBtn.click();

    await product.first().waitFor();

    let count = await product.count();

     console.log("COUNT =", count);

for(let i = 0; i < count; i++)
{
    if(await product.nth(i).locator("b").textContent() === productName)
    {
       await product.nth(i).getByRole('button', { name: 'Add To Cart' }).click();
        break;
    }
}

    await page.locator("//button[@routerlink='/dashboard/cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();

    await page.locator("//button[@type='button']").last().click();
    const pageheading = page.locator("//div[normalize-space(.)='Payment Method']").isVisible();
    expect(pageheading).toBeTruthy();

    const dropdowndate = page.locator("//select[contains(@class,'ddl')]");
    await dropdowndate.nth(0).click();
    await dropdowndate.nth(0).selectOption({ label: "12" });

    const droupdownmonth = page.locator("//select[contains(@class,'ddl')]");
    await droupdownmonth.nth(0).click();
    await droupdownmonth.nth(1).selectOption({ label: "12" });

    const cvv = page.locator("//input[contains(@class,'txt')]").nth(1);
    await cvv.fill("123");

    const name = page.locator("//input[contains(@class,'txt')]").nth(2);
    await name.fill("Dhinesh Kumar");

    const applycoupon = page.locator("//input[contains(@class,'txt')]").nth(3);
    await applycoupon.fill("rahulshettyacademy");

    const applycouponbtn = page.locator("//button[contains(@class,'btn')]").last();
    await applycouponbtn.click();

const dynamicdropdown = page.locator(
    "//input[@placeholder='Select Country']"
);

await dynamicdropdown.waitFor();
await dynamicdropdown.click();

await dynamicdropdown.pressSequentially("ind", { delay: 150 });

console.log(
    "Value after typing =",
    await dynamicdropdown.inputValue()
);

const countryOptions = page.locator("//button[contains(@class,'ta-item')]");

await countryOptions.first().waitFor();

const dropdowncount = await countryOptions.count();

console.log("COUNT =", dropdowncount);

for (let i = 0; i < dropdowncount; i++) {

    const text = await countryOptions.nth(i).textContent();

    console.log(`Option ${i} = "${text}"`);

    if (text?.trim() === "India") {
        await countryOptions.nth(i).click();
        break;
    }
}

const afterenteringcountry = await dynamicdropdown.inputValue();

console.log("After entering country =", afterenteringcountry);

await expect(page.locator("//div[@class='user__name mt-5']//label")).toHaveText("dhinesh.kumar.ia14@gmail.com");

let placeorder = await page.locator("//a[text()='Place Order ']");

await expect(placeorder).toBeVisible();

await placeorder.click();

const ordersuccesssfull = await page.locator("//h1[@class='hero-primary']").textContent();

expect(ordersuccesssfull).toBe(" Thankyou for the order. ")

const orderid = await page.locator("//label[@class='ng-star-inserted']").textContent();

const orderid_1 = orderid.trim().replace(/\|/g, "").trim();

console.log(orderid_1)

await page.locator("//button[@routerlink='/dashboard/myorders']").click();

const orderideverification = await page.locator(".table-bordered tbody tr th")

await orderideverification.first().waitFor();

let orderidcount = await orderideverification.count();

for(let i =0; i< orderidcount ; i++)
{
    let matchingelement = await orderideverification.nth(i).textContent()


    if(matchingelement.trim()=== orderid_1)
    {
        console.log("The Order is Placed successfully", matchingelement)
        break;
    }
}

});