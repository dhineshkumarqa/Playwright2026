import{test,request,expect} from '@playwright/test';

test('API headers', async ( ) =>
{
    const payload = {
    title: "QA Automation",
    body: "Learning HTTP Headers",
    userId: 1
};

const apiContext = await request.newContext();

const response = await apiContext.post('https://jsonplaceholder.typicode.com/posts',
    {
        data: payload,
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    }
)

expect(response.status()).toBe(201)

const responsebody = await response.json();

console.log(responsebody)

expect(responsebody.title).toBe("QA Automation")
})