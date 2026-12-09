import {test} from '@playwright/test'
import {POManager} from '../PageObjectModel/POManager'

test("Ecommerce end to end using POM", async({page}) =>
{
    const product = 'Black T-Shirt';
    const pommanger = new POManager(page)
    const Login = pommanger.Loginpage()
    await Login.goto();
    await Login.validLogin('demo@demo.com','demo')
    const homepage = pommanger.HomePage()
    await homepage.Menfasion()
    const meanwear  = pommanger.Menwear()
    await meanwear.selectProduct(product)

    await homepage.Menfasion()



})