import { expect, test } from '@playwright/test';

test('the home page loads with every section and its pictures', async ({ page }) => {
  const broken: string[] = [];
  page.on('response', (r) => { if (r.status() >= 400) broken.push(r.url()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Rajesh Soni');
  for (const id of ['about', 'skills', 'projects', 'experience', 'education', 'contact']) await expect(page.locator('#' + id)).toBeAttached();
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); }
  });
  expect(broken).toEqual([]);
});

test('the theme switch turns the page dark and remembers it', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  if (!(await toggle.isVisible())) test.skip(true, 'the switch sits in the desktop nav');
  await toggle.click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});
