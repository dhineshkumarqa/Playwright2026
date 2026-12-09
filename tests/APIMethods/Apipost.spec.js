import {test,request,expect} from '@playwright/test';

test('API post request', async()=>
{
const payload = {
    title: "Playwright Learning",
    body: "Learning API automation",
    userId: 1
};

 const apiContext = await request.newContext();

 const response = await apiContext.post('https://jsonplaceholder.typicode.com/posts',
 {
     data: payload
 });

console.log(response.status());

expect(response.status()).toBe(201);

const responseBody = await response.json();

console.log(responseBody);

console.log(responseBody.id);

expect(responseBody.title).toBe("Playwright Learning");

await apiContext.dispose();

})

