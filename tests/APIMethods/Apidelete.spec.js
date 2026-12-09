import {test,request,expect} from '@playwright/test'

test('Api delete test', async () =>
{

  const apiContext = await request.newContext();

  const response = await apiContext.delete('https://jsonplaceholder.typicode.com/posts/2')
  

  const responsebody = await response.json();

  console.log(responsebody)
})