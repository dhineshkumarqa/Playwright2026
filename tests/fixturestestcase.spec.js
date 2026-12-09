import { customfixture } from "./fixtures/myfixtures";

customfixture('running the fixtures', async ({myfixture}) =>
{
    await myfixture.locator('.inventory_item').filter({hastext:'Sauce Labs Backpack' })
    .getByRole('button', {name : 'Add to cart'}).click();
    
})