import { LoginPage } from '../PageObjectModel/LoginPage'
import { HomePage } from '../PageObjectModel/Homepage'
import { Menwear } from '../PageObjectModel/Menwear'


class POManager
{
    constructor(page)
    {
        this.page = page
        this.loginpage = new LoginPage(page)
        this.homePage = new HomePage(page)
        this.menwear = new Menwear(page)
    
    }

    Loginpage()
    {
         return this.loginpage
    }

    HomePage()
    {
        return this.homePage;
    }

    Menwear()
    {
        return this.menwear;
    }
}

module.exports = {POManager}