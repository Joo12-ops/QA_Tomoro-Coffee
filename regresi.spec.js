const {test, expect} = require('@playwright/test');

test.describe('Tes Regresi - TOMORO COFFEE', () => {
    test('tes1 : Navigasi Pada Halaman Utama', async({page})=> {
        await page.goto('https://www.tomoro-coffee.id/home', {waitUntil: 'domcontentloaded'});
        await expect(page.getByText('Home').first()).toBeVisible();
        await expect(page.getByText('About').first()).toBeVisible();
        await expect(page.getByText('Kemitraan').first()).toBeVisible();
        await expect(page.getByText('Download App').first()).toBeVisible();
    });

    test('tes2 : Informasi Kontak', async({page})=> {
        await page.goto('https://www.tomoro-coffee.id/home', {waitUntil: 'domcontentloaded'});
        await expect(page.getByText('0811-1051-0332').first()).toBeVisible();
        await expect(page.getByText('hitomoro@tomoro-coffee.com').first()).toBeVisible();
    });

    test('tes3 : Legal Footer', async({page}) => {
        await page.goto('https://www.tomoro-coffee.id/home', {waitUntil: 'domcontentloaded'});
        await expect(page.getByText(/Terms and Condition/i)).toBeVisible();
        await expect(page.getByText(/Privacy Policy/i)).toBeVisible();
    });

    test('tes4 : Halaman Kemitraan', async({page, context}) => {
        await page.goto('https://www.tomoro-coffee.id/home', {waitUntil: 'domcontentloaded'});
        const kemitraan = page.getByText('Kemitraan').first();
        await kemitraan.click();
        await page.waitForTimeout(1500);
        const halaman = context.pages();
        const halamanaktif = halaman[halaman.length -1];
        await expect(halamanaktif.locator('body')).not.toContainText(/Account Suspended/i);
    });
});
