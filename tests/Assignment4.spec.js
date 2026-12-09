import {test,request,expect} from '@playwright/test'
import { loginAndGoToEvent } from './Helpers/loginAndGoToEvents.js';
const payload = {email: "111assignment@Yahoo.com", password: "Dk@20secu@"}
const gmail  = 'error1@gmail.com';
const userpassword = '123@qwA123';

 const BASE_URL = 'https://api.eventhub.rahulshettyacademy.com';
 let Eventid = '';
 let dataid = '';

test('Api login using email id', async({browser}) =>
{
    const apiContext = await request.newContext();
    const response = await apiContext.post(BASE_URL + '/api/auth/login',
        {
            data: payload
            
        }
    )

    console.log(response.status())

    expect(response.ok()).toBeTruthy()

    const responsebody = await response.json();

    const token = responsebody.token;

    console.log(token)

    const response1 = await apiContext.get(BASE_URL + '/api/events',
        {
            headers : {
                'Authorization' : `Bearer ${token}`,
            }
        })

        console.log(response1.status());
        expect(response1.ok()).toBeTruthy();

        const responsegetbody = await response1.json()

        console.log(responsegetbody)

        Eventid = responsegetbody.data[0].id;
        console.log(Eventid)

  const response3 = await apiContext.post(BASE_URL + '/api/bookings',
    {
       data: {'eventId' : Eventid,
       'customerName' : 'Anu',
       'customerEmail' : '111assignment@Yahoo.com',
       'customerPhone' : '98976534567',
       'quantity' : 1,
       },
       headers : {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
       }
    })

    console.log(response3.status());

    expect(response3.ok()).toBeTruthy();

    const responsebody3 = await response3.json();

    console.log(responsebody3)

   dataid = responsebody3.data.id
   
   console.log(dataid)
   
  const context =  await browser.newContext();
  const page = await context.newPage();
  await loginAndGoToEvent(page,gmail,userpassword)
  await page.goto('https://eventhub.rahulshettyacademy.com' + `/bookings/${dataid}`, {
    waitUntil: 'networkidle'
});
  
await expect(page.getByText('Access Denied')).toBeVisible();

await expect(
    page.getByText('You are not authorized to view this booking')
).toBeVisible();

})