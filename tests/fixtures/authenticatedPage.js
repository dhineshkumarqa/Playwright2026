import {test ,request,expect} from '@playwright/test';

const BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';

const payload = {
    email: 'error1@gmail.com',
    password: '123@qwA123'
}

export const Eventlogin = test.extend({
    authenticatedPage : async ({page}, use) =>
    { 
    //Login in to the website
    await page.goto('https://eventhub.rahulshettyacademy.com/login')
    const useremail =  page.getByRole('textbox', { name: 'Email' });
    const password =  page.getByRole('textbox', {name: 'password'});
    const signin =  page.getByText('Sign In').last();
    const eventslink = page.getByRole("link", {name: 'Events'}).first();

    await useremail.fill('error1@gmail.com');
    await password.fill('123@qwA123');
    await signin.click();
    await eventslink.click();

    await use(page);

    console.log('login sucessfull')

    },
    
    createEvent: async({request}) =>
    {
         const loginResponse = await request.post(
            BASE_URL + '/api/auth/login',
            {
                data: payload
            }
        );

        expect(loginResponse.ok()).toBeTruthy();

        // Step 2: Extract token
        const loginData = await loginResponse.json();

        const token = loginData.token;

        // Step 3: Create event
        const eventResponse = await request.post(
            BASE_URL + '/api/events',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                data: {
                    name: 'Playwright Fixture Event'
                    // Add other mandatory fields from API documentation
                }
            }
        );

        expect(eventResponse.ok()).toBeTruthy();

        // Step 4: Extract event details
        const eventData = await eventResponse.json();

        // Step 5: Yield event response to test
        await use(eventData.data);
    }

});

export { expect };


