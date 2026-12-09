import {test,expect,request} from '@playwright/test';

test('API put request', async()=>
{
    const payload = {
    title: "Playwright API Testing",
    body: "Learning PUT request",
    userId: 1
};

 const apiContext = await request.newContext();
 
 const response = await apiContext.put('https://jsonplaceholder.typicode.com/posts/2',{
    data: payload
 })

 const responsebody = await response.json();

 console.log(responsebody)

 console.log(response.status());

 expect(response.status()).toBe(200)

 await expect(responsebody.title).toBe('Playwright API Testing')

})