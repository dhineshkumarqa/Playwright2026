import {test, expect} from '@playwright/test';

test('webtable practice', async ({page}) => 
{
    
    //Login in to the website
    await page.goto('https://eventhub.rahulshettyacademy.com/login')
    const useremail =  page.getByRole('textbox', { name: 'Email' });
    const password =  page.getByRole('textbox', {name: 'password'});
    const signin =  page.getByText('Sign In').last();
    const clickadmintoolbar =  page.getByRole('button', {name: 'Admin'});   
    const clickmanageevents =  page.getByRole('link', {name: 'Manage Events'}).last();
    const eventspageheading =  page.getByRole('heading', {name: '+ New Event'});
    const eventmessage = page.getByText('. Once the limit is reached, your oldest event is automatically replaced when you add a new one.');
    const eventtitle = page.getByPlaceholder('Event title');
    const eventdescription = page.getByPlaceholder('Describe the event…');
    const eventcategory = page.locator('//select[@id="category"]');
    const eventcity = page.getByPlaceholder('e.g. Bangalore');
    const eventvenu = page.getByPlaceholder('Venue name & address');
    const dateandtime = page.getByRole('textbox', { name: 'Event Date & Time*' });
    const eventprice = page.getByPlaceholder('0.00');
    const totalseats = page.getByPlaceholder('e.g. 500');
    const addevent = page.locator("//button[@id='add-event-btn']");
    const eventslink = page.getByRole("link", {name: 'Events'}).first();
    //const seatcount =  page.locator("//div//p[@class='text-lg font-bold text-indigo-700']//following::span[15]")
    const ticketcount =  page.locator("//span[@id='ticket-count']");
    const ticketfullname = page.getByPlaceholder('Your full name');
    const ticketemail = page.getByPlaceholder('you@email.com');
    const ticketphonenumber = page.getByPlaceholder("+91 98765 43210");
    const ticketconform = page.getByRole('button', {name: 'Confirm Booking'});
    const bookingreference = page.locator("//span[text()='Booking Ref']//following-sibling::span");
    const viewmybooking  = page.getByRole("button", {name: 'View My Bookings'});
    const verifythebookings = page.locator("//div[@id='booking-card']")



    await useremail.fill('error@gmail.com');
    await password.fill('Dk20secu@');
    await signin.click();
    await expect(page).toHaveTitle('EventHub — Discover & Book Events');
    
    //Step 2 — Create a new event
    await clickadmintoolbar.click();
    await clickmanageevents.click();
    await expect(eventspageheading).toHaveText('+ New Event');
    await expect(eventmessage).toHaveText('You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.');
    await eventtitle.fill('Harrish jayaraj concert live');
    const storevalue = await eventtitle.inputValue();
    await eventdescription.fill('This is event to bring back our golden musical era!!');
    await eventcategory.selectOption('Concert');
    await eventcity.fill('Bangalore');
    await eventvenu.fill('whitefiled, banagalore');
    await dateandtime.fill('2026-12-14T13:24');
    await eventprice.fill('1000');
    await totalseats.fill('150');
    await addevent.click();
    
    //Step 3 — Find the event card and capture seats
    await eventslink.click();
    const newevent = page.locator("//article[@id='event-card']").filter({hasText:storevalue });
    console.log('Event card count:', await newevent.count());
    await newevent.scrollIntoViewIfNeeded();
    await expect(newevent).toBeVisible(storevalue)
    const seatcount = newevent.locator("span.text-emerald-600");
    const beforeText = await seatcount.textContent();
    const seatcountbefore = Number(beforeText.match(/\d+/)[0]);
    console.log("Seats before booking:", seatcountbefore);
    await newevent.getByRole('link', {name: 'Book Now'}).click();

    //Step 5 — Fill booking form
    const count = await ticketcount.textContent();
    expect(count?.trim()).toBe("1");
    await ticketfullname.fill("dhineshkumar");
    await ticketemail.fill("erriro@gmail.com");
    await ticketphonenumber.fill("+91 45678 93243");
    await ticketconform.click();

    //Step 6 — Verify booking confirmation
    await expect(bookingreference).toBeVisible();
    const ref = (await bookingreference.textContent())?.trim();
    expect(ref).toBeTruthy();
    expect(ref).toMatch(/^H-[A-Z0-9]+$/);
    console.log("Booking reference: "+ ref)

    //Step 7 — Verify in My Bookings
    await viewmybooking.click();
    await expect(page.url()).toContain("bookings")
    const verifytheref = verifythebookings.filter({hasText:ref})
    await expect(verifytheref).toBeVisible();
    const verifytheheading = verifythebookings.filter({hasText:storevalue}).first();
    await expect(verifytheheading).toBeVisible();

    //Step 8 — Verify seat reduction
    await eventslink.click();
    console.log('Event card count:', await newevent.count());
    await newevent.scrollIntoViewIfNeeded();
    await expect(newevent).toBeVisible(storevalue)
    const afterText = await seatcount.textContent();
    const seatcountafter = Number(afterText.match(/\d+/)[0]);
    console.log("Seats after booking:", seatcountafter);
    expect(seatcountafter).toBe(seatcountbefore - 1);
})