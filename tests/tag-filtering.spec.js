const { test, expect } = require('@playwright/test');

test.describe('Tag Filtering', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should navigate to projects page and filter by tag and sidebar', async ({ page }) => {
    // Find the C# skill chip on the home page
    const csharpChip = page.locator('.skill-chip:has-text("C#")').first();
    await expect(csharpChip).toBeVisible();

    // Click it
    await csharpChip.click();

    // Should be on projects page with tag param
    await expect(page).toHaveURL(/.*\/projects\/\?tag=C%23/);

    // Filter status bar should be visible
    const filterStatus = page.locator('#filter-status');
    await expect(filterStatus).toBeVisible();
    await expect(page.locator('#active-tag-name')).toHaveText('C#');

    // Only projects with C# should be visible
    const visibleProjects = page.locator('.project-section:not([hidden])');
    const projectCount = await visibleProjects.count();
    expect(projectCount).toBeGreaterThan(0);

    // Sidebar should only show visible projects
    const visibleSidebarLinks = page.locator('.sidebar-nav li:not([hidden])');
    // Note: The sidebar on the projects page might have other links, 
    // but the project specific ones are under .sidebar-nav
    await expect(visibleSidebarLinks).toHaveCount(projectCount);

    // Verify each visible project actually has the tag
    for (let i = 0; i < projectCount; i++) {
      const project = visibleProjects.nth(i);
      const tags = await project.getAttribute('data-tech');
      expect(tags.toLowerCase()).toContain('c#');
    }

    // Clear filter
    const clearBtn = page.locator('#clear-filter');
    await clearBtn.click();

    // Filter status should be hidden
    await expect(filterStatus).not.toBeVisible();
    
    // URL should be cleaned up (no query param)
    await expect(page).toHaveURL(/.*\/projects\/$/);

    // All projects and sidebar links should be visible again
    const allProjects = page.locator('.project-section');
    const allSidebarLinks = page.locator('.sidebar-nav li');
    await expect(visibleProjects).toHaveCount(await allProjects.count());
    await expect(visibleSidebarLinks).toHaveCount(await allSidebarLinks.count());
  });
});
