import assert from 'node:assert/strict';

export async function verifyBrowser(chromium, origin) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    page.setDefaultTimeout(10000);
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
    const task = {
      id: 'fixture-task', title: 'Fixture Task', description: 'Original description',
      projectId: 'fixture-project', project: { id: 'fixture-project', name: 'Existing Project' },
      status: 'TODO', priority: 'LOW',
      dueDate: '2027-01-09T12:30:00.000Z', scheduledDate: '2027-01-07',
      createdAt: new Date().toISOString(), tags: [],
    };
    let onboardingCompleted = false;
    const settings = {
      userName: user.name,
      userEmail: 'fixture@example.com',
      theme: 'light',
      dailyReviewReminder: true,
      streakAlerts: true,
      calendarSync: false,
    };
    let taskPatch;
    let habitCreated;
    let brainPayload;
    let hierarchyRequests = 0;
    let projectCreated = false;
    let areaDeleteAttempted = false;
    const mockApi = async (route) => {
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
      if (pathname === '/api/tasks/fixture-task' && request.method() === 'PATCH') {
        taskPatch = request.postDataJSON();
        return route.fulfill({ json: { ...task, ...taskPatch } });
      }
      if (pathname === '/api/brain/chat' && request.method() === 'POST') {
        brainPayload = request.postDataJSON();
        return route.fulfill({ json: { text: 'Saved workspace fixture answer', mode: 'heuristic' } });
      }
      if (pathname === '/api/habits' && request.method() === 'POST') {
        habitCreated = request.postDataJSON();
        return route.fulfill({ status: 201, json: {
          ...habitCreated, id: 'fixture-habit', completedDays: [], completedToday: false,
        } });
      }
      if (pathname === '/api/habits/fixture-habit' && request.method() === 'PATCH') {
        habitCreated = { ...habitCreated, ...request.postDataJSON() };
        return route.fulfill({ json: {
          ...habitCreated, id: 'fixture-habit', completedDays: [], completedToday: false,
        } });
      }
      if (pathname === '/api/calendar') {
        const params = new URL(request.url()).searchParams;
        return route.fulfill({ json: {
          startDate: params.get('start'),
          endDate: params.get('end'),
          tasks: [task],
          unscheduledTasks: [],
          habits: [],
          habitLogs: [],
          projectMilestones: [],
        } });
      }
      if (pathname === '/api/settings' && request.method() === 'PATCH') {
        onboardingCompleted = request.postDataJSON().onboardingCompleted;
        return route.fulfill({ json: { ...settings, onboardingCompleted } });
      }
      if (pathname === '/api/settings/reset' && request.method() === 'POST') {
        return route.fulfill({ status: 500, json: { error: 'Reset failed in test fixture.' } });
      }
      if (pathname === '/api/sidebar') hierarchyRequests++;
      const responses = {
        '/api/auth/session': { user },
        '/api/settings': { ...settings, onboardingCompleted },
        '/api/inbox': captures,
        '/api/sidebar': [area],
        '/api/tasks': [task],
        '/api/habits': habitCreated ? [{ ...habitCreated, id: 'fixture-habit', completedDays: [] }] : [],
        '/api/dashboard': {},
        '/api/analytics': {
          areaProgress: {}, momentumData: [], habitHeatmap: {},
          unassignedCount: 0, activeProjects: [
            { id: 'fixture-project', name: 'Existing Project', pct: 0, total: 1, openTasks: 1, areaName: 'Fixture Area' },
            { id: 'empty-project', name: 'Empty Project', pct: 0, total: 0, hasTasks: false, openTasks: 0 },
          ],
          thisWeekMetrics: { completedThisWeek: 0, createdThisWeek: 0, habitCompletionRate: 0, activeProjectsCount: 0 },
        },
      };
      return route.fulfill({ json: responses[pathname] ?? [] });
    };
    await page.route('**/api/**', mockApi);

    await page.goto(origin);
    await page.getByRole('button', { name: 'Start Product Tour' }).click();
    await page.getByText('Start in the Inbox', { exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await page.getByText('Start in the Inbox', { exact: true }).waitFor({ state: 'hidden' });
    assert.equal(onboardingCompleted, true);
    await page.locator('#tour-settings-tab').click();
    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Seed Default Data' }).click();
    await page.getByRole('alert').filter({ hasText: 'Reset failed in test fixture.' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Seed Default Data' }).isEnabled(), true);
    console.log('The product tour dismisses cleanly and a failed reset shows the error.');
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

    page.once('dialog', (dialog) => {
      assert.match(dialog.message(), /Only empty Areas can be deleted/);
      return dialog.accept();
    });
    await areaRow.hover();
    await areaRow.getByTitle('Delete Area').click();
    const error = page.getByRole('alert').filter({ hasText: 'Area contains children' });
    await error.waitFor({ timeout: 5000 });
    await error.getByText('Projects: 2', { exact: true }).waitFor();
    assert.equal(areaDeleteAttempted, true);
    console.log('Area conflict produces visible feedback.');

    await areaRow.getByText('Fixture Area', { exact: true }).click();
    const projectCard = page.locator('main').getByRole('button', { name: /Existing Project/ });
    await projectCard.click({ timeout: 5000 });
    await page.locator('main').getByRole('heading', { name: /Existing Project Workspace/ }).waitFor();
    console.log('The Area canvas opens the selected child Project workspace.');

    for (const width of [390, 820]) {
      const touchPage = await browser.newPage({ viewport: { width, height: 900 }, hasTouch: true });
      try {
        await touchPage.route('**/api/**', mockApi);
        await touchPage.goto(origin);
        if (width < 768) await touchPage.getByTitle('Open sidebar').tap();
        const addProject = touchPage.locator('#tour-area-row').getByTitle('Add Project');
        await addProject.waitFor();
        const opacity = await addProject.evaluate((button) => getComputedStyle(button.parentElement).opacity);
        assert.equal(opacity, '1', 'Touch hierarchy actions must be shown without hover');
        await addProject.tap();
        await touchPage.getByPlaceholder('Project name...').waitFor();
      } finally {
        await touchPage.close();
      }
    }
    console.log('Touch hierarchy controls work at 390px and 820px.');

    await page.getByRole('button', { name: 'Tasks', exact: true }).first().click();
    await page.getByTitle('Edit Task').click();
    assert.equal(await page.getByLabel('Status', { exact: true }).inputValue(), 'TODO');
    assert.equal(await page.getByLabel('Priority', { exact: true }).inputValue(), 'LOW');
    assert.equal(await page.getByLabel('Due Date', { exact: true }).inputValue(), '2027-01-09');
    assert.equal(await page.getByLabel('Scheduled Date', { exact: true }).inputValue(), '2027-01-07');
    await page.getByLabel('Status', { exact: true }).selectOption('IN_PROGRESS');
    await page.getByLabel('Priority', { exact: true }).selectOption('URGENT');
    await page.getByLabel('Due Date', { exact: true }).fill('');
    const patched = page.waitForResponse((response) =>
      new URL(response.url()).pathname === '/api/tasks/fixture-task' && response.request().method() === 'PATCH'
    );
    await page.getByRole('button', { name: 'Save Changes', exact: true }).click();
    await patched;
    assert.equal(taskPatch.status, 'IN_PROGRESS');
    assert.equal(taskPatch.priority, 'URGENT');
    assert.equal(taskPatch.dueDate, null);
    assert.equal(taskPatch.scheduledDate, '2027-01-07');
    assert.equal(taskPatch.projectId, 'fixture-project');
    console.log('Task editing preserves Project placement and independently updates due and scheduled dates.');

    await page.waitForTimeout(4100);
    const previousRequests = hierarchyRequests;
    const refreshed = page.waitForResponse((response) => new URL(response.url()).pathname === '/api/sidebar');
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
    await refreshed;
    assert.ok(hierarchyRequests > previousRequests);
    console.log('Returning focus refreshes the hierarchy.');

    const day = (value) => new Date(value).getUTCDay();
    const difference = (start, end) => (Date.parse(end) - Date.parse(start)) / 86400000;
    const rangedCalendarResponse = (matches) => page.waitForResponse((response) => {
      const url = new URL(response.url());
      return url.pathname === '/api/calendar' && url.searchParams.has('start') &&
        url.searchParams.has('end') && matches(url.searchParams);
    }, { timeout: 7000 }).then((response) => new URL(response.url()).searchParams);
    const monthRequest = rangedCalendarResponse(() => true);
    await page.getByRole('button', { name: 'Calendar', exact: true }).first().click();
    const month = await monthRequest;
    assert.equal(day(month.get('start')), 1);
    assert.equal(day(month.get('end')), 0);
    assert.ok([34, 41].includes(difference(month.get('start'), month.get('end'))));
    const weekRequest = rangedCalendarResponse((params) => difference(params.get('start'), params.get('end')) === 6);
    await page.getByRole('button', { name: 'Week', exact: true }).click();
    const week = await weekRequest;
    const nextWeekRequest = rangedCalendarResponse((params) => params.get('start') !== week.get('start'));
    await page.getByTitle('Next period').click();
    const nextWeek = await nextWeekRequest;
    assert.equal(day(week.get('start')), 1);
    assert.equal(day(week.get('end')), 0);
    assert.equal(difference(week.get('start'), week.get('end')), 6);
    assert.equal(difference(week.get('start'), nextWeek.get('start')), 7);
    console.log('Calendar requests the displayed Monday-first month and week ranges.');

    await page.getByRole('button', { name: 'Habits', exact: true }).first().click();
    await page.getByRole('button', { name: 'New Habit', exact: true }).click();
    await page.getByPlaceholder('e.g. Drink 3L water daily').fill('Selected days routine');
    await page.getByRole('button', { name: 'Weekly', exact: true }).click();
    const weekdays = page.getByRole('group', { name: 'Selected weekdays' });
    for (const name of ['Monday', 'Wednesday', 'Friday']) {
      await weekdays.getByRole('button', { name, exact: true }).click();
      assert.equal(await weekdays.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'), 'true');
    }
    const created = page.waitForResponse((response) =>
      new URL(response.url()).pathname === '/api/habits' && response.request().method() === 'POST'
    );
    await page.getByRole('button', { name: 'Create Habit', exact: true }).last().click();
    await created;
    assert.equal(habitCreated.frequency, 'WEEKLY');
    assert.deepEqual(habitCreated.weekdays, [1, 3, 5]);
    await page.getByText('Selected days routine', { exact: true }).first().click();
    const editWeekdays = page.getByRole('group', { name: 'Selected weekdays' });
    for (const name of ['Monday', 'Wednesday', 'Friday']) {
      const chip = editWeekdays.getByRole('button', { name, exact: true, pressed: true });
      await chip.click();
    }
    const saved = page.waitForResponse((response) =>
      new URL(response.url()).pathname === '/api/habits/fixture-habit' && response.request().method() === 'PATCH'
    );
    await page.getByRole('button', { name: 'Save schedule', exact: true }).click();
    await saved;
    assert.equal(habitCreated.weekdays, null);
    console.log('Weekly Habit creation saves Monday, Wednesday and Friday, and editing can clear the schedule.');

    await page.getByRole('button', { name: 'Close habit details', exact: true }).click();
    await page.getByRole('button', { name: 'Analytics', exact: true }).first().click();
    const cards = [
      'life-focus', 'momentum', 'active-projects', 'why-am-i-stuck',
      'habit-consistency', 'unassigned-thoughts', 'this-week', 'attention-required', 'next-week',
    ];
    for (const card of cards) await page.locator('#card-' + card).waitFor();
    await page.getByText(/No completed tasks in this range yet/).waitFor();
    await page.locator('#card-why-am-i-stuck').getByText('Fixture Task', { exact: true }).waitFor();
    await page.locator('#card-active-projects').getByText('No tasks', { exact: true }).waitFor();
    console.log('The nine Analytics cards render with guidance for an empty momentum range.');

    const signedOut = await browser.newPage();
    try {
      const signedOutRequests = [];
      await signedOut.route('**/api/**', (route) => {
        const { pathname } = new URL(route.request().url());
        signedOutRequests.push(pathname);
        return route.fulfill({
          status: pathname === '/api/auth/session' ? 200 : 401,
          json: null,
        });
      });
      await signedOut.goto(origin);
      await signedOut.getByRole('button', { name: 'Continue with Google', exact: true }).waitFor();
      assert.deepEqual(signedOutRequests, ['/api/auth/session']);
    } finally {
      await signedOut.close();
    }
    console.log('The signed-out app offers Google authentication.');

    await page.getByRole('button', { name: /^Ask My Brain/ }).first().click();
    const chatInput = page.getByPlaceholder('Search, filter, or chat about your thoughts...');
    await chatInput.fill('List my tasks');
    await chatInput.press('Enter');
    await page.getByText('Saved workspace fixture answer', { exact: true }).waitFor();
    assert.equal(Object.hasOwn(brainPayload, 'items'), false);
    assert.equal(brainPayload.messages.at(-1).text, 'List my tasks');
    await page.getByText(/AI.*advisory|AI-generated/i).first().waitFor();
    console.log('Ask My Brain submits conversation text and labels generated answers.');
  } finally {
    await browser.close();
  }
}
