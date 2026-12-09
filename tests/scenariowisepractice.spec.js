import {test,expect} from "@playwright/test";

test("sceanrio wise practice", async({page})=>
{
    //scenario 1: login using valid scenario

    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    const username = page.locator("//input[@id='user-name']");
    const password = page.locator("//input[@id='password']");
    const loginbtn = page.locator("//input[@id='login-button']");

    await username.fill("standard_user");
    await password.fill("secret_sauce");
    await loginbtn.click()

    let verifyloginsuccessfull = page.locator("//div[text()='Swag Labs']");
    let gettext = await verifyloginsuccessfull.textContent();
    console.log(gettext);
    await expect(verifyloginsuccessfull).toBeVisible();

    //sceanrio 2: Product Selection

    const products = page.locator("//div[text()='Sauce Labs Backpack']")

    await expect(products).toBeVisible();

    const addToCartButton = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");

     await expect(addToCartButton).toBeVisible();
    await addToCartButton.click();

    const cartButton = page.locator("//a[@class='shopping_cart_link']");
    await expect(cartButton).toBeVisible();
    await cartButton.click();

    const selectedProduct = page.locator("//div[text()='Sauce Labs Backpack']");
    await expect(selectedProduct).toBeVisible();

    //scenario 3: Checkout Process

    const checkoutButton = page.locator("//button[@id='checkout']");
    await expect(checkoutButton).toBeEnabled();
    await checkoutButton.click();

    const verifypagetitle = page.locator("//span[text()='Checkout: Your Information']")

    const pagetitle = await verifypagetitle.textContent();

    expect(pagetitle).toBe("Checkout: Your Information");

    const userName = page.locator("//input[@id='first-name']");
    const lastName = page.locator("//input[@id='last-name']");
    const postalCode = page.locator("//input[@id='postal-code']");

    await userName.fill("Dhinesh");
    await lastName.fill("Kumar");
    await postalCode.fill("600100");

   const continueButton = page.locator("//input[@id='continue']");
   await expect(continueButton).toBeEnabled();
   await continueButton.click();

   const details = page.locator("//div[text()='SauceCard #31337']");
   await expect(details).toBeVisible();
   
   const shippinginformation = page.locator("//div[text()='Free Pony Express Delivery!']");
   await expect(shippinginformation).toBeVisible();

   const totalamount = await page.locator("//div[@data-test='total-label']").textContent();
   await expect(totalamount).toBe("Total: $32.39");

   const finishButton = page.locator("//button[@id='finish']");
    await expect(finishButton).toBeEnabled();
    await finishButton.click();

    const orderconfirmation = page.locator("//h2[text()='Thank you for your order!']");
    const orderconfirmationtext = await orderconfirmation.textContent();
    console.log(orderconfirmationtext);
    await expect(orderconfirmation).toBeVisible();

    const backHomeButton = page.locator("//button[@id='back-to-products']");
    await expect(backHomeButton).toBeEnabled();
    await backHomeButton.click();

    await expect(verifyloginsuccessfull).toBeVisible();


});