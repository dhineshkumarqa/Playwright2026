import {test,request,expect} from '@playwright/test';

const loginpayload = {email:"user@testautomationtv.com",password:"user123"}



test('Login API secnario', async ({})=>
{
   const ApiContext = await request.newContext();

   const response = await ApiContext.post('https://demo.testautomationtv.com/api/auth/login',
   {
    data:loginpayload
   })

   console.log(response.status());

   expect(response.status()).toBe(200)

   const responsebody = await response.json();

   console.log(responsebody)

   console.log( "Token: " , responsebody.token)

   const token = responsebody.token;
   const tokentype = responsebody.tokenType;


  const response1 = await ApiContext.get('https://demo.testautomationtv.com/api/auth/status');

console.log("GET Status:", response1.status());
expect(response1.status()).toBe(200);
console.log("GET Response:", await response1.json());
   await ApiContext.dispose();

})

