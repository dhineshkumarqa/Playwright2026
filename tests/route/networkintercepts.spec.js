import {test,request,expect} from '@playwright/test';

test('@Api network intercepts', async({page})=>
{
    await page.route('https://testheon.com/practice/api/v1/store/catalog?featured=1&limit=6',
    route => 
     {
        route.continue({url : 'https://testheon.com/practice/api/v1/store/catalog?featured=1&limit=2'})
     });

     await page.goto('https://testheon.com/practice/apps/ecommerce/')
     await page.pause(3000);

})