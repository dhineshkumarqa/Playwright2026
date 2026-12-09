import {test, expect} from '@playwright/test'

test("Assesment2 conform the eligibilty", async ({page}) =>
{

    // Step 1 — Login to the website
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const useremail = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: 'password' });
    const signin = page.getByText('Sign In').last();

    await useremail.fill('error@gmail.com');
    await password.fill('Dk20secu@');
    await signin.click();

    await expect(page).toHaveTitle(
        'EventHub — Discover & Book Events'
    );

    // Step 2 — Navigate to Manage Events
    const clickadmintoolbar = page.getByRole('button', { name: 'Admin' });
    const clickmanageevents = page.getByRole('link', { name: 'Manage Events' }).last();
    const eventspageheading = page.getByRole('heading', { name: '+ New Event' });

    await clickadmintoolbar.click();
    await clickmanageevents.click();

    await expect(eventspageheading).toHaveText('+ New Event');

    const eventmessage = page.getByText(
        'You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.'
    );

    await expect(eventmessage).toBeVisible();

    // Step 3 — Create a new event
    const eventtitle = page.getByPlaceholder('Event title');
    const eventdescription = page.getByPlaceholder('Describe the event…');
    const eventcategory = page.locator('//select[@id="category"]');
    const eventcity = page.getByPlaceholder('e.g. Bangalore');
    const eventvenu = page.getByPlaceholder('Venue name & address');
    const dateandtime = page.getByRole('textbox', { name: 'Event Date & Time*' });
    const eventprice = page.getByPlaceholder('0.00');
    const totalseats = page.getByPlaceholder('e.g. 500');
    const addevent = page.locator("//button[@id='add-event-btn']");
    

    await eventtitle.fill('Harrish jayaraj concert live');

    // Store event title for reuse
    const storevalue = await eventtitle.inputValue();

    await eventdescription.fill(
        'This is event to bring back our golden musical era!!'
    );

    await eventcategory.selectOption({ label: 'Concert' });
    await eventcity.fill('Bangalore');
    await eventvenu.fill('whitefiled, banagalore');
    await dateandtime.fill('2026-12-14T13:24');
    await eventprice.fill('1000');
    await totalseats.fill('150');

    await addevent.click();

    // Step 4 — Find the newly created event
    const eventslink = page.getByRole('link', { name: 'Events' }).first();

    await eventslink.click();

    const newevent = page
        .locator("//article[@id='event-card']")
        .filter({ hasText: storevalue });

    await expect(newevent).toHaveCount(1);
    await expect(newevent).toBeVisible();

    console.log('Created event:', storevalue);

    // Step 5 — Book a ticket
    await newevent.getByRole('link', { name: 'Book Now' }).click();

    const ticketcount = page.locator("//span[@id='ticket-count']");
    const ticketfullname = page.getByPlaceholder('Your full name');
    const ticketemail = page.getByPlaceholder('you@email.com');
    const ticketphonenumber = page.getByPlaceholder('+91 98765 43210');
    const ticketconform = page.getByRole('button', { name: 'Confirm Booking' });

    await expect(ticketcount).toHaveText('1');

    await ticketfullname.fill('dhineshkumar');
    await ticketemail.fill('erriro@gmail.com');
    await ticketphonenumber.fill('+91 45678 93243');

    await ticketconform.click();

    // Step 6 — Verify booking reference
    const bookingreference = page.locator(
        "//span[text()='Booking Ref']//following-sibling::span"
    );

    await expect(bookingreference).toBeVisible();

    const ref = (await bookingreference.textContent())?.trim();

    expect(ref).toBeTruthy();
    expect(ref).toMatch(/^H-[A-Z0-9]+$/);

    console.log('Booking reference:', ref);

    // Step 7 — Navigate to My Bookings
    const viewmybooking = page.getByRole('button', {
        name: 'View My Bookings'
    });

    await viewmybooking.click();

    await expect(page).toHaveURL(/bookings/);

    // Step 8 — Verify booking reference and booking title
    const verifythebookings = page.locator("//div[@id='booking-card']");

    const verifytheref = verifythebookings.filter({
        hasText: ref
    });

    await expect(verifytheref).toBeVisible();

    const verifytheheading = verifythebookings
        .filter({ hasText: storevalue })
        .first();

    await expect(verifytheheading).toBeVisible();

    console.log('Verified booking reference:', ref);
    console.log('Verified booking title:', storevalue);

    const first_character_ref = ref.charAt(0);
    const first_character_title = storevalue.charAt(0);

    await expect(first_character_ref).toBe(first_character_title);

    const viewdetails = verifytheheading.getByRole("button",{name: 'View Details'})
    await viewdetails.click();
    const verifytheheadingrefund = page.getByRole("heading", {name: 'Refund'})
    await expect(verifytheheadingrefund).toBeVisible();
    const clickeleigibility = page.getByRole("button", {name: 'Check eligibility for refund?'})
    await expect(clickeleigibility).toBeVisible({timeout: 10000});
    await clickeleigibility.click();
    const verifythetext = await page.locator("//span//strong").textContent();
    await expect(verifythetext).toContain("Eligible for refund.");
});

test("not eligible for refund", async ({page}) =>
{
      // Step 1 — Login to the website
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const useremail = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: 'password' });
    const signin = page.getByText('Sign In').last();

    await useremail.fill('error@gmail.com');
    await password.fill('Dk20secu@');
    await signin.click();

    await expect(page).toHaveTitle(
        'EventHub — Discover & Book Events'
    );

    // Step 2 — Navigate to Manage Events
    const clickadmintoolbar = page.getByRole('button', { name: 'Admin' });
    const clickmanageevents = page.getByRole('link', { name: 'Manage Events' }).last();
    const eventspageheading = page.getByRole('heading', { name: '+ New Event' });

    await clickadmintoolbar.click();
    await clickmanageevents.click();

    await expect(eventspageheading).toHaveText('+ New Event');

    const eventmessage = page.getByText(
        'You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.'
    );

    await expect(eventmessage).toBeVisible();

    // Step 3 — Create a new event
    const eventtitle = page.getByPlaceholder('Event title');
    const eventdescription = page.getByPlaceholder('Describe the event…');
    const eventcategory = page.locator('//select[@id="category"]');
    const eventcity = page.getByPlaceholder('e.g. Bangalore');
    const eventvenu = page.getByPlaceholder('Venue name & address');
    const dateandtime = page.getByRole('textbox', { name: 'Event Date & Time*' });
    const eventprice = page.getByPlaceholder('0.00');
    const totalseats = page.getByPlaceholder('e.g. 500');
    const addevent = page.locator("//button[@id='add-event-btn']");
    

    await eventtitle.fill('Harrish jayaraj concert live');

    // Store event title for reuse
    const storevalue = await eventtitle.inputValue();

    await eventdescription.fill(
        'This is event to bring back our golden musical era!!'
    );

    await eventcategory.selectOption({ label: 'Concert' });
    await eventcity.fill('Bangalore');
    await eventvenu.fill('whitefiled, banagalore');
    await dateandtime.fill('2026-12-14T13:24');
    await eventprice.fill('1000');
    await totalseats.fill('150');

    await addevent.click();

    // Step 4 — Find the newly created event
    const eventslink = page.getByRole('link', { name: 'Events' }).first();

    await eventslink.click();

    const newevent = page
        .locator("//article[@id='event-card']")
        .filter({ hasText: storevalue });

    await expect(newevent).toHaveCount(1);
    await expect(newevent).toBeVisible();

    console.log('Created event:', storevalue);

    // Step 5 — Book a ticket
    await newevent.getByRole('link', { name: 'Book Now' }).click();

    const ticketcount = page.locator("//span[@id='ticket-count']");
    for(let i=0;i<2;i++)
    {
        const tickectcountincrease = page.locator("//button[@type='button']").last();
        await tickectcountincrease.click();
    }
    const ticketfullname = page.getByPlaceholder('Your full name');
    const ticketemail = page.getByPlaceholder('you@email.com');
    const ticketphonenumber = page.getByPlaceholder('+91 98765 43210');
    const ticketconform = page.getByRole('button', { name: 'Confirm Booking' });

    await expect(ticketcount).toHaveText('3');

    await ticketfullname.fill('dhineshkumar');
    await ticketemail.fill('erriro@gmail.com');
    await ticketphonenumber.fill('+91 45678 93243');

    await ticketconform.click();

    // Step 6 — Verify booking reference
    const bookingreference = page.locator(
        "//span[text()='Booking Ref']//following-sibling::span"
    );

    await expect(bookingreference).toBeVisible();

    const ref = (await bookingreference.textContent())?.trim();

    expect(ref).toBeTruthy();
    expect(ref).toMatch(/^H-[A-Z0-9]+$/);

    console.log('Booking reference:', ref);

    // Step 7 — Navigate to My Bookings
    const viewmybooking = page.getByRole('button', {
        name: 'View My Bookings'
    });

    await viewmybooking.click();

    await expect(page).toHaveURL(/bookings/);

    // Step 8 — Verify booking reference and booking title
    const verifythebookings = page.locator("//div[@id='booking-card']");

    const verifytheref = verifythebookings.filter({
        hasText: ref
    });

    await expect(verifytheref).toBeVisible();

    const verifytheheading = verifythebookings
        .filter({ hasText: storevalue })
        .first();

    await expect(verifytheheading).toBeVisible();

    console.log('Verified booking reference:', ref);
    console.log('Verified booking title:', storevalue);

    const first_character_ref = ref.charAt(0);
    const first_character_title = storevalue.charAt(0);

    await expect(first_character_ref).toBe(first_character_title);

    const viewdetails = verifytheheading.getByRole("button",{name: 'View Details'})
    await viewdetails.click();
    const verifytheheadingrefund = page.getByRole("heading", {name: 'Refund'})
    await expect(verifytheheadingrefund).toBeVisible();
    const clickeleigibility = page.getByRole("button", {name: 'Check eligibility for refund?'})
    await expect(clickeleigibility).toBeVisible({timeout: 10000});
    await clickeleigibility.click();
    const verifythetext = await page.locator("//span//strong").textContent();
    await expect(verifythetext).toContain("Not eligible for refund.");

})

