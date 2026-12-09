import {test,expect} from '@playwright/test'
let username = '';
let password = '';
let sigininbutton = '';
let cheapestvalue = '';
test('Login page', async({page}) =>
{
    await page.goto('https://www.saucedemo.com/');
     username = page.getByPlaceholder('Username');
     password = page.getByPlaceholder('Password');
     sigininbutton = page.getByRole('button', {name : 'Login'});

    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await sigininbutton.click();
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toContainText('Products');
    const product = page.locator('.inventory_item_description').filter({hasText: 'Sauce Labs Backpack'})

    await expect(product).toBeVisible()
})

test('identify the cheapest available product and add it to the shopping cart', async({page}) =>
{ 
      await page.goto('https://www.saucedemo.com/');

    // Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    // Get all product names
    const allproductname = await page
        .locator('.inventory_item_name')
        .allTextContents();

    // Get all product prices
    const lowestprice = await page
        .locator('.inventory_item_price')
        .allTextContents();

    // Convert string prices into numbers
    const numberarray = lowestprice.map(p =>
        Number(p.replace('$', ''))
    );

    // Find the cheapest price
    const cheapestvalue = Math.min(...numberarray);

    // Find the index of the cheapest price
    const cheapestIndex = numberarray.indexOf(cheapestvalue);

    // Get the corresponding product name
    const cheapestProductName = allproductname[cheapestIndex];

    console.log('Cheapest Product:', cheapestProductName);
    console.log('Cheapest Price:', lowestprice[cheapestIndex]);

    // Locate the cheapest product container
    const product = page.locator('.inventory_item')
        .filter({ hasText: cheapestProductName });

    // Add the cheapest product to cart
    await product.getByRole('button', { name: 'Add to cart' }).click();

    // Verify cart count
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Open shopping cart
    await page.locator('.shopping_cart_link').click();

    // Verify selected product in cart
    await expect(page.locator('.inventory_item_name'))
        .toHaveText(cheapestProductName);

})

test('webelements', async({page}) => 
{
    await page.goto('https://the-internet.herokuapp.com/')
    
    //checkbox
    await page.getByRole("link", {name: 'Checkboxes'}).click();
    await page.locator("//input[@type='checkbox']").first().check();
    await page.locator("//input[@type='checkbox']").last().check();
    console.log(await page.locator("//input[@type='checkbox']").last().isChecked())
    await expect(page.locator("//input[@type='checkbox']").first()).toBeChecked();
    await page.goBack();

    //dropdown
    await page.locator("//a[text()='Dropdown']").click();

    const dropdown = page.locator("//select[@id='dropdown']")

    const dropdownvalue = await dropdown.allTextContents();

    console.log(dropdownvalue)

    await dropdown.selectOption('2')

    await expect(dropdown).toHaveValue('2')

    await dropdown.selectOption('1')

    await expect(dropdown).toHaveValue('1')

    //dynamic dropdown

    await page.goto('https://rahulshettyacademy.com/AutomationPractice');

    await page.locator("//input[@id='autocomplete']").pressSequentially('ind');

    const suggestions = page.locator('#ui-id-1 .ui-menu-item-wrapper');

    console.log(await suggestions.allTextContents());

    await suggestions.filter({ hasText: /^India$/ }).click();

})

test('windows', async({browser})=>
{   
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://the-internet.herokuapp.com/windows')

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', {name:'Click Here'}).click()
    ])

    await newPage.waitForLoadState()
    await expect(newPage.locator("//h3[text()='New Window']")).toHaveText('New Window')
})
