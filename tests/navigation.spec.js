const { test, expect } = require('@playwright/test');

test.describe('Mobile Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Force mobile viewport to ensure menu is visible
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
  });

  test('should open and close the mobile menu', async ({ page }) => {
    const menuToggle = page.locator('#menu-toggle');
    const mobileNav = page.locator('#mobile-nav');

    // Initial state: menu should be hidden
    await expect(menuToggle).toBeVisible();
    await expect(mobileNav).not.toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');

    // Visual Regression Check: button must not be transparent
    const bgColor = await menuToggle.evaluate(el => window.getComputedStyle(el).backgroundColor);
    expect(bgColor).not.toBe('rgba(0, 0, 0, 0)');
    expect(bgColor).not.toBe('transparent');

    // Click to open
    await menuToggle.click();
    await expect(mobileNav).toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');

    // Click to close
    await menuToggle.click();
    await expect(mobileNav).not.toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  });

  test('should close the menu when a link is clicked', async ({ page }) => {
    const menuToggle = page.locator('#menu-toggle');
    const mobileNav = page.locator('#mobile-nav');
    
    await menuToggle.click();
    await expect(mobileNav).toBeVisible();

    // Click the "ARCHIVE" link in the mobile menu
    const archiveLink = page.locator('.mobile-nav-link:has-text("ARCHIVE")');
    await archiveLink.click();

    // Menu should close
    await expect(mobileNav).not.toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    
    // Should have navigated to the projects page
    await expect(page).toHaveURL(/.*\/projects\//);
  });

  test('should close the menu on Escape key', async ({ page }) => {
    const menuToggle = page.locator('#menu-toggle');
    const mobileNav = page.locator('#mobile-nav');
    
    await menuToggle.click();
    await expect(mobileNav).toBeVisible();

    // Press Escape
    await page.keyboard.press('Escape');

    // Menu should close
    await expect(mobileNav).not.toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menuToggle).toBeFocused();
  });

  test('should toggle theme via icon button', async ({ page }) => {
    const themeToggle = page.locator('#theme-toggle-icon');
    
    // Check initial theme (usually dark-toxic)
    const initialTheme = await page.getAttribute('html', 'data-theme');
    
    // Click theme toggle
    await themeToggle.click();
    
    // Theme should change
    const nextTheme = await page.getAttribute('html', 'data-theme');
    expect(nextTheme).not.toBe(initialTheme);
    
    // Click again to cycle back
    await themeToggle.click();
    const finalTheme = await page.getAttribute('html', 'data-theme');
    expect(finalTheme).toBe(initialTheme);
  });
});

test.describe('Tablet Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Tablet viewport
    await page.setViewportSize({ width: 800, height: 1080 });
    await page.goto('/');
  });

  test('should show collapsed sidebar and icon theme toggle', async ({ page }) => {
    const sidebar = page.locator('.sidebar');
    const themeToggleIcon = page.locator('#theme-toggle-icon');
    const menuToggle = page.locator('#menu-toggle');
    const themeSwitcherText = page.locator('.theme-switcher');

    // Sidebar should be visible but narrow
    await expect(sidebar).toBeVisible();
    const sidebarBox = await sidebar.boundingBox();
    expect(sidebarBox.width).toBeLessThan(100); // Collapsed width is ~64px

    // Topnav icons
    await expect(themeToggleIcon).toBeVisible();
    await expect(menuToggle).not.toBeVisible(); // Hidden on tablet
    await expect(themeSwitcherText).not.toBeVisible(); // Hidden on tablet

    // Sidebar text should be hidden
    const sidebarText = page.locator('.sidebar-text').first();
    await expect(sidebarText).not.toBeVisible();

    // Sidebar numbers should be visible
    const sidebarNum = page.locator('.sidebar-num').first();
    await expect(sidebarNum).toBeVisible();
  });
});

test.describe('Desktop Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // Desktop viewport
    await page.setViewportSize({ width: 1440, height: 1080 });
    await page.goto('/');
  });

  test('should hide tool icons and show text theme switcher', async ({ page }) => {
    const themeToggleIcon = page.locator('#theme-toggle-icon');
    const menuToggle = page.locator('#menu-toggle');
    const themeSwitcherText = page.locator('.theme-switcher');
    const topnavTools = page.locator('.topnav-tools');

    await expect(topnavTools).not.toBeVisible();
    await expect(themeToggleIcon).not.toBeVisible();
    await expect(menuToggle).not.toBeVisible();
    await expect(themeSwitcherText).toBeVisible();
  });
});
