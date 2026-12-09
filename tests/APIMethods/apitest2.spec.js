import {test,request,expect} from '@playwright/test';

test('Api test', async () =>
{
    //used to create the new api context for the test
    const apiContext = await request.newContext();
     
    //get the response from the api using get method
    const response = await apiContext.get('https://jsonplaceholder.typicode.com/posts/2');
    
    //console.log the status of the response
    console.log(response.status());

    await expect(response.status()).toBe(200);

    //get the response in json format
    const responseBody = await response.json();

    //print the response body in the console
    console.log(responseBody.userId);

    console.log(responseBody.title)

    await expect(responseBody.id).toBe(2);

})