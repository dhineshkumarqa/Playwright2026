import {test,expect} from '@playwright/test';
import { loginAndGoToEvent } from './Helpers/loginAndGoToEvents.js';

const SIX_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
    { id: 5, title: 'Lollapalooza India', category: 'Festival', eventDate: '2025-06-20T12:00:00.000Z', venue: 'Mahalaxmi Racecourse', city: 'Mumbai', price: '3000', totalSeats: 5000, availableSeats: 2000, imageUrl: null, isStatic: false },
    { id: 6, title: 'AI & ML Expo',    category: 'Conference',  eventDate: '2025-06-25T10:00:00.000Z', venue: 'Bangalore International Exhibition Centre', city: 'Bangalore', price: '750', totalSeats: 300, availableSeats: 180, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 6, limit: 12 },
};

const FOUR_EVENTS_RESPONSE = {
  data: [
    { id: 1, title: 'Tech Summit 2025', category: 'Conference', eventDate: '2025-06-01T10:00:00.000Z', venue: 'HICC', city: 'Hyderabad', price: '999', totalSeats: 200, availableSeats: 150, imageUrl: null, isStatic: false },
    { id: 2, title: 'Rock Night Live',  category: 'Concert',    eventDate: '2025-06-05T18:00:00.000Z', venue: 'Palace Grounds', city: 'Bangalore', price: '1500', totalSeats: 500, availableSeats: 300, imageUrl: null, isStatic: false },
    { id: 3, title: 'IPL Finals',       category: 'Sports',     eventDate: '2025-06-10T19:30:00.000Z', venue: 'Chinnaswamy', city: 'Bangalore', price: '2000', totalSeats: 800, availableSeats: 50, imageUrl: null, isStatic: false },
    { id: 4, title: 'UX Design Workshop', category: 'Workshop', eventDate: '2025-06-15T09:00:00.000Z', venue: 'WeWork', city: 'Mumbai', price: '500', totalSeats: 50, availableSeats: 20, imageUrl: null, isStatic: false },
  ],
  pagination: { page: 1, totalPages: 1, total: 4, limit: 12 },
};


test('mocking using API route assignment', async({page})=>
{
    await page.route('**/api/events**', route =>
    {
        route.fulfill(
            {
                status : 200,
                contentType : 'Application/json',
                body : JSON.stringify(SIX_EVENTS_RESPONSE) 
            }
        )
    })
    await loginAndGoToEvent(page)
    expect(await page.locator('//article[@data-testid = "event-card"]').filter({hasText: 'Tech Summit 2025'})).toBeVisible();
    const number = await page.locator('//article[@data-testid = "event-card"]').count();
    expect(number).toBe(6);

    await expect( page.locator('div').filter({ hasText: 'Your sandbox holds up to 9' }).nth(1)).toBeVisible();
    await expect(page.locator("//span[text()='Your sandbox holds up to ']//strong").first()).toHaveText('9 bookings')


})

test('mocking using 4 event API route assignment', async({page})=>
{
    await page.route('**/api/events**', route =>
    {
        route.fulfill(
            {
                status : 200,
                contentType : 'Application/json',
                body : JSON.stringify(FOUR_EVENTS_RESPONSE) 
            }
        )
    })
    await loginAndGoToEvent(page)
    expect(await page.locator('//article[@data-testid = "event-card"]').filter({hasText: 'Tech Summit 2025'})).toBeVisible();
    const number = await page.locator('//article[@data-testid = "event-card"]').count();
    expect(number).toBe(4);

    await expect( page.locator('div').filter({ hasText: 'Your sandbox holds up to 9' }).nth(1)).not.toBeVisible();
})

