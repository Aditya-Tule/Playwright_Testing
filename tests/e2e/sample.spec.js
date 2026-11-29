const { test, expect } = require('@playwright/test');

test('Verify page heading', async ({ page }) => {
  await page.setContent('<h1>Welcome to Playwright</h1>');
  await expect(page.getByRole('heading')).toHaveText('Welcome to Playwright');
});

test('Verify button click', async ({ page }) => {
  await page.setContent(`<button onclick="document.getElementById('result').textContent='Success'">Submit</button><p id="result"></p>`);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('#result')).toHaveText('Success');
});

test('Verify input field', async ({ page }) => {
  await page.setContent('<label>Name <input type="text"></label>');
  await page.getByLabel('Name').fill('DevOps');
  await expect(page.getByLabel('Name')).toHaveValue('DevOps');
});
