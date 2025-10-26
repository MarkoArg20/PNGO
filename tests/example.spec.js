// @ts-check
import { test, expect } from '@playwright/test';
import { verifyGridSorting } from '../pages/grid';

let gridSorting;

test.beforeEach(async ({ page, request }) => {

  await page.goto('https://pis.s-test.eprostor.si/pis-ua/seznam.html')
  gridSorting = new verifyGridSorting(page);
})





test('Prv test kejs', async ({ page }) => {
    await gridSorting.verifyButtonFunctionality();
});

