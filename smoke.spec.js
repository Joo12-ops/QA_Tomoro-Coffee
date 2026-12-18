const {test, expect} = require('@playwright/test');

test.describe('Uji Smoke - Website TOMORO COFFEE', () => {
    test('Smoke1 : Home Page merespons HTTP 200 dan render konten Vue SPA', async({page}) => {
        const respon = await page.goto('https://www.tomoro-coffee.id/home', {waitUntil:'domcontentloaded'});
        expect(respon.status()).toBe(200);
        await expect(page).toHaveTitle(/TOMORO COFFEE/i);
        await expect(page.getByText(/Enjoy Your Coffee Time/i)).toBeVisible();
    });

});
