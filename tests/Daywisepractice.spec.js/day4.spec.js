import {test,expect} from '@playwright/test'

test('webtable practice', async ({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    //1.Locate the course table and retrieve all its rows.

   const courserows =  await page.locator("//table[@name='courses']")

   const alltherows = await courserows.locator("//tbody//tr");

   const rowcount = await alltherows.count();

   for(let i=0;i<rowcount; i++)
   {
      const rowtext = await alltherows.nth(i).textContent();
      console.log(rowtext);
   }

   //2 Print the course names and prices.

    const courselist = await alltherows.locator("//td[2]");

   const total_count = await courselist.count();

   console.log(total_count)

   const course_name = [];
   const price = [];

   for(let i =0; i<total_count; i++)
   {
     course_name[i] = await courselist.nth(i).textContent();
     console.log(course_name[i]);
   }

   const courseprice = await alltherows.locator("//td[3]");

   const total_price_count = await courseprice.count(); 

   console.log(total_price_count);

   for( let i =0 ; i<total_price_count; i++)
   {
        price[i] = await courseprice.nth(i).allTextContents();   
        console.log(price[i]);
   }

   //3. Find a particular course by its name and extract its price.
   const targetcourse = 'Appium (Selenium) - Mobile Automation Testing from Scratch';

   const targetprice = '30';

   for(let i=0; i<total_count; i++)
   {
        for(let j=0; j<total_price_count; j++)
        {
            if(course_name.includes(targetcourse) && price.includes(targetprice))
            {
                console.log(`The price of ${targetcourse} is ${price}`);
                break;
            }
        }
   }

   //4 Identify all courses priced above 25.
   
   for (let i = 0; i < total_count; i++) {
    const currentPrice = Number(price[i][0]);

    if (currentPrice > 25) {
        console.log(
            `Course: ${course_name[i]}, Price: ${currentPrice}`
        );
    }
}

   //5. Calculate the sum of those prices

   let sum = 0;

   for(let  i = 0; i< total_price_count; i++)
   {
        sum = sum + parseInt(price[i])
   }

   console.log(`The sum of prices for courses pricedis ${sum}`);

   //6. Assert that your chosen course exists in the table

   let courseexists = false;

   for(let i = 0; i< total_count; i++)
   {
    if(course_name[i] === targetcourse)
    {
        courseexists = true;
        break;  
    }
   }
   await expect(courseexists).toBeTruthy();
 console.log(`The course ${targetcourse} exists in the table: ${courseexists}`);

})