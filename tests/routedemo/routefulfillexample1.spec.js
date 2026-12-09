import {test,request,expect} from '@playwright/test'
let mockdata = 
[
  {
    "id": 101,
    "name": "Strawberry"
  },
  {
    "id": 102,
    "name": "Mango"
  },
  {
    "id": 103,
    "name": "Watermelon"
  }
]

test('mocking the api product using routefullfill', async({page})=>
{

   await page.route('https://demo.playwright.dev/api-mocking/api/v1/fruits', async route=>
   {
    await route.fulfill
    ({
        status : 200 ,
        contentType: "application/json",
        body: JSON.stringify(mockdata)
    })

   })
   await page.goto("https://demo.playwright.dev/api-mocking")
   await expect(page.locator("//li[text()='Strawberry']")).toBeVisible();
   await page.pause(3000)
})