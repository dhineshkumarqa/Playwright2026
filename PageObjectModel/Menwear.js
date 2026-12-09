class Menwear
{
    constructor(page)
    {
        this.page = page
    }

    async selectProduct(product)
    {
            const selectProduct = this.page
        .locator('#product-list')
        .filter({ hasText: product })
        .getByRole('button', { name: `Add ${product} to cart` });

    await selectProduct.click();
    }
}

module.exports = {Menwear}