import {test,request,expect} from '@playwright/test';

const mockProducts = {
    Items: [
        {
            id: 101,
            title: "iPhone 16",
            price: 1000,
            desc: "Mock iPhone product",
            img: "imgs/galaxy_s6.jpg",
            cat: "phone"
        },
        {
            id: 102,
            title: "Samsung S25",
            price: 900,
            desc: "Mock Samsung product",
            img: "imgs/Lumia_1520.jpg",
            cat: "phone"
        }
    ],
    LastEvaluatedKey: {
        id: "102"
    }
};

test('@Api running the network project', async ({page}) =>
{
    await page.route('https://api.demoblaze.com/entries', async route=>
    {

       await route.fulfill(
       {
        status : 200,
        contentType: "application/json",
        body : JSON.stringify(mockProducts)
       })

    })
    
   //await page.waitForResponse("https://api.demoblaze.com/entries");
   await page.goto("https://www.demoblaze.com/");
   await page.pause();

   await expect(page.getByText('iPhone 16')).toBeVisible();
   await expect(page.getByText('Samsung S25')).toBeVisible();

})