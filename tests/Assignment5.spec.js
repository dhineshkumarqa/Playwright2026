import {Eventlogin} from './fixtures/authenticatedPage.js'

Eventlogin('assignment for creating Event', async ({ authenticatedPage,
    createEvent}) =>
{ 

    await authenticatedPage.goto('/events');

    await expect(
        authenticatedPage.getByText(createEvent.name)
    ).toBeVisible();

});

