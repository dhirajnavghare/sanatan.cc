import { test, expect } from '@playwright/test';

test.describe('sanatan.cc Website & Closed Testing Showcase', () => {
  test('renders home showcase with screenshots, closed testing form, and language toggle', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Sanatan/i })).toBeVisible();
    await expect(page.getByText(/Join Closed Testing/i).first()).toBeVisible();
    await expect(page.getByText(/Inside the Sanatan Mobile App/i)).toBeVisible();
    await expect(page.getByText(/Request Closed Tester Access/i)).toBeVisible();

    // Switch screenshot preview
    await page.getByRole('button', { name: 'Shubh Muhurta Finder' }).click();
    await expect(page.getByText(/Discover auspicious timings across 8 classical categories/i)).toBeVisible();

    // Toggle language to Hindi
    await page.getByTestId('header-lang-btn').click();
    await expect(page.getByText(/सनातन ऐप के अंदर की झलक/i)).toBeVisible();
  });

  test('navigates all top tabs and legal pages cleanly', async ({ page }) => {
    for (const path of ['/about', '/privacy', '/terms', '/contact']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
    }
  });
});
