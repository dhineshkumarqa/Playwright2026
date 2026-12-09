import {test, expect} from '@playwright/test';
import ExcelJs from 'exceljs';
import fs from 'node:fs/promises';
import path from 'node:path';

test('Excel automation test', async({page}) =>
{
    await page.goto('https://toscaautomation.com/practice/test-data-workbook/');

    const DownloadPath = path.resolve('downloads');
    await fs.mkdir(DownloadPath, {recursive: true});

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', {name: 'Download TestData_Master.xlsx'}).click()
    ])

    const filePath = path.join(DownloadPath, download.suggestedFilename());

    await download.saveAs(filePath);

    console.log(`Downloaded file saved at: ${filePath}`);

    const workbook = new ExcelJs.Workbook();

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Passengers');

   worksheet.eachRow((row, rowNumber) => {

    if (row.getCell(1).value === 'Sam') {
        row.getCell(2).value = 'Emmanuel';
    }

});

await workbook.xlsx.writeFile(filePath);

await page.locator('#workbook-upload').setInputFiles(filePath);

await expect(page.getByRole('button', {name: 'Passengers'})).toBeVisible();

})