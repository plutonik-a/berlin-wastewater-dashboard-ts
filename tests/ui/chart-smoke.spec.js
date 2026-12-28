/*!
 * Berlin Wastewater Dashboard
 * Copyright (c) 2025 Alexandra von Criegern
 * Licensed under the ISC License.
 */

/**
 * @file chart-smoke.spec.js
 * @description Smoke test for chart rendering using Playwright.
 */

import { test, expect } from '@playwright/test';

test('Chart renders with data', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);

  const chartSvg = page.locator('.chart-svg');
  await expect(chartSvg).toBeVisible();

  const dataElements = chartSvg.locator(
    '.chart-point:visible, .chart-line:visible'
  );

  await expect(dataElements.first()).toBeVisible({
    timeout: 15_000
  });
});