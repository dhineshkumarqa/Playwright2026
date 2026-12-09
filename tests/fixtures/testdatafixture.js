import {test as base} from '@playwright/test';

export const testdata = base.extend(
{
customized: {
    username: "standard_user",
    password: "secret_sauce",
    expectedTitle: "Products"
}
})