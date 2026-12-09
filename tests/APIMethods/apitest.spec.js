import {test,request} from '@playwright/test';

test('Api test', async () =>
{
    //used to create the new api context for the test
    const apiContext = await request.newContext();
     
    //get the response from the api using get method
    const response = await apiContext.get('https://jsonplaceholder.typicode.com/posts/1');
    
    //console.log the status of the response
    console.log(await response.status());

    //get the response in json format
    const responseBody = await response.json();

    //print the response body in the console
    console.log(responseBody);

})