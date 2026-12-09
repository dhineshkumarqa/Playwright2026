import {test, expect, request} from '@playwright/test';
import {Apiutils1} from './Utlis/APiutlis1';
const loginpayload = {userEmail: "dhinesh.kumar.ia14@gmail.com", userPassword: "Sdk14secure@"}
const orderpayload = {orders: [{country: "Switzerland", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
 
 
let response;
test.beforeAll( async()=>
{
   const apiContext = await request.newContext();
   const apiUtils = new Apiutils1(apiContext,loginpayload);
   response =  await apiUtils.createOrder(orderpayload);
 
})
 
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
    await page.addInitScript(value => {
 
        window.localStorage.setItem('token',value);
    }, response.token );
await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");
 
 
for(let i =0; i<await rows.count(); ++i)
{
   const rowOrderId =await rows.nth(i).locator("th").textContent();
   if (response.orderId.includes(rowOrderId))
   {
       await rows.nth(i).locator("button").first().click();
       break;
   }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 
//Verify if order created is showing in history page
// Precondition - create order -