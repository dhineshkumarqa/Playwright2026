export async function loginAndGoToEvent(page,gmail,userpassword)
    {
    //Login in to the website
    await page.goto('https://eventhub.rahulshettyacademy.com/login')
    const useremail =  page.getByRole('textbox', { name: 'Email' });
    const password =  page.getByRole('textbox', {name: 'password'});
    const signin =  page.getByText('Sign In').last();
    const eventslink = page.getByRole("link", {name: 'Events'}).first();

    await useremail.fill(gmail);
    await password.fill(userpassword);
    await signin.click();
    await eventslink.click();
    }
