import assert from 'node:assert/strict';

export async function verifyBrowser(chromium, origin) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    const user = { id: 'fixture-user', name: 'Local Checks' };
    const captures = ['NOTE', 'HABIT'].map((type) => ({
      id: type,
      type,
      rawContent: 'Capture ' + type,
      createdAt: new Date().toISOString(),
      status: 'INBOX',
    }));
    const area = {
      id: 'fixture-area',
      name: 'Fixture Area',
      projects: [{ id: 'fixture-project', name: 'Existing Project', subProjects: [] }],
    };
    let projectCreated = false;
    let areaDeleteAttempted = false;
    await page.route('**/api/**', async (route) => {
      const request = route.request();
      const { pathname } = new URL(request.url());
      if (pathname === '/api/projects' && request.method() === 'POST') {
        const project = { id: 'new-project', name: request.postDataJSON().name, subProjects: [] };
        area.projects.push(project);
        projectCreated = true;
        return route.fulfill({ status: 201, json: project });
      }
      if (pathname === '/api/areas/fixture-area' && request.method() === 'DELETE') {
        areaDeleteAttempted = true;
        return route.fulfill({
          status: 409,
          json: {
            error: 'Area contains children',
            code: 'AREA_NOT_EMPTY',
            counts: { projects: 2, tasks: 0, notes: 0, habits: 0 },
          },
        });
      }
      const responses = {
        '/api/auth/session': { user },
        '/api/settings': { theme: 'light', onboardingCompleted: true },
        '/api/inbox': captures,
        '/api/sidebar': [area],
        '/api/dashboard': {},
        '/api/calendar': {},
      };
      return route.fulfill({ json: responses[pathname] ?? [] });
    });

    await page.goto(origin);
    await page.getByRole('button', { name: 'Inbox', exact: true }).first().click();
    const promote = page.getByRole('button', { name: 'Promote', exact: true });
    await promote.nth(0).click();
    await page.getByText('MARKDOWN CONTENT', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await promote.nth(1).click();
    await page.getByText('HABIT NAME', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    console.log('Note and Habit triage forms preselect the intended type.');

    const areaRow = page.locator('#tour-area-row');
    await areaRow.getByRole('button').first().click();
    await page.getByText('Existing Project', { exact: true }).waitFor();
    await areaRow.hover();
    await areaRow.getByTitle('Add Project').click();
    const projectName = page.getByPlaceholder('Project name...');
    await projectName.fill('New Project');
    await projectName.press('Enter');
    await page.getByText('New Project', { exact: true }).waitFor({ timeout: 5000 });
    assert.equal(projectCreated, true);
    console.log('Creating a Project preserves its parent Area expansion.');

    page.on('dialog', (dialog) => dialog.accept());
    await areaRow.hover();
    await areaRow.getByTitle('Delete Area').click();
    const error = page.getByRole('alert').filter({ hasText: 'Area contains children' });
    await error.waitFor({ timeout: 5000 });
    await error.getByText('Projects: 2', { exact: true }).waitFor();
    assert.equal(areaDeleteAttempted, true);
    console.log('Area conflict produces visible feedback.');
  } finally {
    await browser.close();
  }
}
