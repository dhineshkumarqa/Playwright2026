class LoginPage
{
    constructor(page)
    {
        this.page = page;
        this.username = page.getByPlaceholder('Email');
        this.password = page.getByPlaceholder('Password');
        this.signinButton = page.getByRole('button', {name: 'Login'})
    }

    async goto()
    {
        await this.page.goto('https://shop.qaautomationlabs.com/index.php')
    }

    async validLogin(email,password)
    {
        await this.username.fill(email);
        await this.password.fill(password);
        await this.signinButton.click()
    }
}

module.exports = {LoginPage}