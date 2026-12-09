import {expect} from '@playwright/test'
class HomePage
{
    constructor(page)
    {
        this.page = page;
        this.fasion = page.locator("//h3[text()='Men Fashion']//following::a").first();
    }

    async Menfasion()
    {
        await expect(this.fasion).toBeVisible();
        await this.fasion.click()
        
    }
}

module.exports = {HomePage}