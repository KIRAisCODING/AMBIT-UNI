const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 3899;
const DEBUG_PORT = 9229;
const staticDir = path.resolve(__dirname, '../backend/public');

// Track all network requests received by mock backend
const networkRequests = [];

let mockHierarchy = [
  {
    id: 'area_work_1',
    name: 'Work',
    projects: [
      {
        id: 'proj_launch_1',
        name: 'Product Launch',
        subProjects: [
          {
            id: 'sub_q4_1',
            name: 'Q4 Release'
          }
        ]
      }
    ]
  },
  {
    id: 'area_personal_2',
    name: 'Personal',
    projects: []
  }
];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    let parsedBody = null;
    try { parsedBody = JSON.parse(body); } catch(e) { parsedBody = body; }
    
    networkRequests.push({
      method: req.method,
      url: req.url,
      pathname,
      search: url.search,
      body: parsedBody
    });

    // Static assets
    if (pathname.startsWith('/assets/')) {
      const filePath = path.join(staticDir, pathname);
      if (fs.existsSync(filePath)) {
        const ext = path.extname(filePath);
        const mime = ext === '.js' ? 'application/javascript' : ext === '.css' ? 'text/css' : 'application/octet-stream';
        res.writeHead(200, { 'Content-Type': mime });
        return fs.createReadStream(filePath).pipe(res);
      }
    }

    // Auth
    if (pathname === '/api/auth/session') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        user: { id: 'usr_diag_user', name: 'Diagnosis User', email: 'diag@ambit.ai' },
        expires: new Date(Date.now() + 86400000).toISOString(),
      }));
    }

    // Settings
    if (pathname === '/api/settings') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        userName: 'Diagnosis User',
        userEmail: 'diag@ambit.ai',
        theme: 'light',
        dailyReviewReminder: true,
        streakAlerts: true,
        calendarSync: false,
        onboardingCompleted: true,
      }));
    }

    // Sidebar hierarchy
    if (pathname === '/api/sidebar') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(mockHierarchy));
    }

    // Areas API
    if (pathname === '/api/areas' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(mockHierarchy));
    }
    if (pathname === '/api/areas' && req.method === 'POST') {
      const newArea = {
        id: 'area_' + Date.now(),
        name: parsedBody.name,
        projects: []
      };
      mockHierarchy.push(newArea);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(newArea));
    }
    if (pathname.startsWith('/api/areas/') && req.method === 'DELETE') {
      const areaId = pathname.replace('/api/areas/', '');
      const area = mockHierarchy.find(a => a.id === areaId);
      if (area && area.projects && area.projects.length > 0) {
        // Enforce Decision 02 guardrail: 409 Conflict if children exist!
        res.writeHead(409, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({
          error: "Cannot delete Area: contains active children",
          code: "AREA_NOT_EMPTY",
          counts: { projects: area.projects.length, tasks: 0, notes: 0, habits: 0 }
        }));
      }
      mockHierarchy = mockHierarchy.filter(a => a.id !== areaId);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, deletedId: areaId }));
    }

    // Projects API
    if (pathname === '/api/projects' && req.method === 'POST') {
      const targetArea = mockHierarchy.find(a => a.id === parsedBody.areaId);
      const newProj = {
        id: 'proj_' + Date.now(),
        name: parsedBody.name,
        subProjects: []
      };
      if (targetArea) {
        targetArea.projects.push(newProj);
      }
      res.writeHead(201, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(newProj));
    }
    if (pathname.startsWith('/api/projects/') && req.method === 'DELETE') {
      const projId = pathname.replace('/api/projects/', '');
      const policy = url.searchParams.get('policy');
      if (!policy) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: "Explicit deletion policy required" }));
      }
      for (const a of mockHierarchy) {
        a.projects = a.projects.filter(p => p.id !== projId);
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, deletedId: projId, policy }));
    }

    // SubProjects API
    if (pathname === '/api/subprojects' && req.method === 'POST') {
      let targetProj = null;
      for (const a of mockHierarchy) {
        const p = a.projects.find(proj => proj.id === parsedBody.projectId);
        if (p) { targetProj = p; break; }
      }
      const newSub = { id: 'sub_' + Date.now(), name: parsedBody.name };
      if (targetProj) targetProj.subProjects.push(newSub);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(newSub));
    }
    if (pathname.startsWith('/api/subprojects/') && req.method === 'DELETE') {
      const subId = pathname.replace('/api/subprojects/', '');
      for (const a of mockHierarchy) {
        for (const p of a.projects) {
          p.subProjects = p.subProjects.filter(s => s.id !== subId);
        }
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: true, deletedId: subId }));
    }

    // Default mock responses
    if (pathname === '/api/tasks' || pathname === '/api/inbox' || pathname === '/api/notes' || pathname === '/api/habits') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify([]));
    }
    if (pathname === '/api/dashboard') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        greeting: { userName: 'Diagnosis User', dateFormatted: 'Wednesday, Nov 11' },
        todayFocus: { overdueCount: 0, dueTodayCount: 0, inProgressCount: 0, tasks: [] },
        upcomingHorizon: [],
        activeProjects: [],
        habitsSnapshot: [],
        inboxSnapshot: [],
      }));
    }
    if (pathname === '/api/calendar') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        startDate: '2026-11-01', endDate: '2026-11-30',
        tasks: [], unscheduledTasks: [], habitLogs: [], habits: [], projectMilestones: []
      }));
    }
    if (pathname === '/api/analytics') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        momentumData: [], trendStatus: { text: 'Stable', color: 'text-gray-500' },
        areaProgress: {}, thisWeekMetrics: { tasksCompleted: 0, habitsMaintained: 0, activeProjects: 0 }
      }));
    }

    const indexPath = path.join(staticDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      return fs.createReadStream(indexPath).pipe(res);
    }
    res.writeHead(404);
    res.end('Not found');
  });
});

async function runDiagnosis() {
  await new Promise(r => server.listen(PORT, r));
  console.log(`Diagnosis Mock Server listening on http://localhost:${PORT}`);

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--window-size=1440,900',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--no-sandbox',
    '--disable-gpu',
    `http://localhost:${PORT}/`,
  ]);

  try {
    // Wait for Chrome to boot
    await new Promise(r => setTimeout(r, 1500));
    const listRes = await fetch(`http://localhost:${DEBUG_PORT}/json/list`);
    const listData = await listRes.json();
    const page = listData.find(t => t.type === 'page');
    if (!page || !page.webSocketDebuggerUrl) throw new Error('No page WebSocket URL');

    const WebSocket = require(path.join(__dirname, '../backend/node_modules/ws'));
    const ws = new WebSocket(page.webSocketDebuggerUrl);

    await new Promise((resolve, reject) => {
      ws.on('open', resolve);
      ws.on('error', reject);
    });

    let msgId = 1;
    const evaluate = (expression) => {
      return new Promise((resEval) => {
        const reqId = msgId++;
        const handler = (msg) => {
          const data = JSON.parse(msg.toString());
          if (data.id === reqId) {
            ws.removeListener('message', handler);
            resEval(data.result?.result?.value);
          }
        };
        ws.on('message', handler);
        ws.send(JSON.stringify({
          id: reqId,
          method: 'Runtime.evaluate',
          params: { expression, returnByValue: true, awaitPromise: true }
        }));
      });
    };

    // Wait for React to mount and load initial hierarchy
    console.log('Waiting for React app to mount and fetch initial data...');
    await new Promise(r => setTimeout(r, 2000));

    // Install window.confirm spy and event recorder in the page
    await evaluate(`
      window._confirmCalls = [];
      window._originalConfirm = window.confirm;
      window.confirm = function(msg) {
        window._confirmCalls.push(msg);
        return true; // Auto-confirm for diagnosis
      };
      window._alertCalls = [];
      window.alert = function(msg) {
        window._alertCalls.push(msg);
      };
      window._loggedEvents = [];
    `);

    console.log('\n======================================================');
    console.log('1. INSPECTION: Tasks Navigation & Actions in Sidebar');
    console.log('======================================================');
    const tasksInspection = await evaluate(`
      (() => {
        const allNavButtons = Array.from(document.querySelectorAll('nav button'));
        const tasksButton = allNavButtons.find(b => b.textContent.includes('Tasks'));
        
        // Search for any icons or action buttons inside or adjacent to Tasks
        let tasksCreateIcon = null;
        let tasksDeleteIcon = null;
        let childrenButtons = [];
        if (tasksButton) {
          childrenButtons = Array.from(tasksButton.querySelectorAll('button, svg')).map(el => ({
            tag: el.tagName,
            title: el.getAttribute('title'),
            classes: el.className
          }));
          // Look at siblings or parent
          const parent = tasksButton.parentElement;
          const siblingButtons = Array.from(parent.querySelectorAll('button')).map(b => b.textContent.trim());
        }

        return {
          tasksButtonFound: !!tasksButton,
          tasksButtonText: tasksButton ? tasksButton.textContent.trim() : null,
          hasCreateIcon: !!document.querySelector('button[title*="Task"][title*="Add"], button[title*="Task"][title*="Create"]'),
          hasDeleteIcon: !!document.querySelector('button[title*="Task"][title*="Delete"]'),
          tasksChildrenElements: childrenButtons
        };
      })()
    `);
    console.log('Tasks in Sidebar:', JSON.stringify(tasksInspection, null, 2));

    console.log('\n======================================================');
    console.log('2. INSPECTION: Hierarchy Explorer Header (Create Area)');
    console.log('======================================================');
    const addAreaInspection = await evaluate(`
      (() => {
        const addAreaBtn = document.querySelector('button[title="Add new Area"]');
        if (!addAreaBtn) return { error: 'Add new Area button not found' };

        const style = window.getComputedStyle(addAreaBtn);
        const rect = addAreaBtn.getBoundingClientRect();

        return {
          found: true,
          title: addAreaBtn.getAttribute('title'),
          tagName: addAreaBtn.tagName,
          computedOpacity: style.opacity,
          computedDisplay: style.display,
          computedPointerEvents: style.pointerEvents,
          rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          isFormInitiallyPresent: !!document.querySelector('input[placeholder="New Area name..."]')
        };
      })()
    `);
    console.log('Add Area Button:', JSON.stringify(addAreaInspection, null, 2));

    // Test clicking "Add new Area"
    console.log('\n--> Testing Click on "Add new Area" icon...');
    const addAreaClickResult = await evaluate(`
      (() => {
        const addAreaBtn = document.querySelector('button[title="Add new Area"]');
        addAreaBtn.click();
        const inputAfterClick = document.querySelector('input[placeholder="New Area name..."]');
        return {
          inputFoundAfterClick: !!inputAfterClick,
          inputIsFocused: inputAfterClick === document.activeElement,
          inputTag: inputAfterClick ? inputAfterClick.tagName : null,
          parentFormTag: inputAfterClick ? inputAfterClick.parentElement.tagName : null
        };
      })()
    `);
    console.log('Result after clicking "Add new Area":', JSON.stringify(addAreaClickResult, null, 2));

    // Test submitting a new area
    console.log('\n--> Submitting new area name "Finance"...');
    networkRequests.length = 0; // Clear requests log
    const submitAreaResult = await evaluate(`
      (async () => {
        const input = document.querySelector('input[placeholder="New Area name..."]');
        if (!input) return { error: 'Input not found' };
        input.value = 'Finance';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const form = input.closest('form');
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        
        await new Promise(r => setTimeout(r, 600));
        
        const areaNodes = Array.from(document.querySelectorAll('#tour-sidebar-areas ~ div span'))
          .map(el => el.textContent.trim())
          .filter(t => ['Work', 'Personal', 'Finance'].includes(t));
        return {
          submitted: true,
          areaNodesFound: areaNodes,
          inputStillVisible: !!document.querySelector('input[placeholder="New Area name..."]')
        };
      })()
    `);
    console.log('Submit Area Result:', JSON.stringify(submitAreaResult, null, 2));
    console.log('Network Requests during Create Area:', JSON.stringify(networkRequests, null, 2));

    console.log('\n======================================================');
    console.log('3. INSPECTION: Area Row Action Buttons (Add Project & Delete Area)');
    console.log('======================================================');
    const areaRowInspection = await evaluate(`
      (() => {
        const areaRow = document.querySelector('#tour-area-row');
        if (!areaRow) return { error: 'tour-area-row not found' };

        const addProjectBtn = areaRow.querySelector('button[title="Add Project"]');
        const deleteAreaBtn = areaRow.querySelector('button[title="Delete Area"]');
        const actionsContainer = addProjectBtn ? addProjectBtn.parentElement : null;

        const containerStyle = actionsContainer ? window.getComputedStyle(actionsContainer) : null;
        const addProjStyle = addProjectBtn ? window.getComputedStyle(addProjectBtn) : null;
        const delAreaStyle = deleteAreaBtn ? window.getComputedStyle(deleteAreaBtn) : null;

        return {
          areaRowClasses: areaRow.className,
          actionsContainerClasses: actionsContainer ? actionsContainer.className : null,
          unhovered: {
            containerOpacity: containerStyle ? containerStyle.opacity : null,
            containerPointerEvents: containerStyle ? containerStyle.pointerEvents : null,
            addProjOpacity: addProjStyle ? addProjStyle.opacity : null,
            delAreaOpacity: delAreaStyle ? delAreaStyle.opacity : null,
          }
        };
      })()
    `);
    console.log('Area Row Action Buttons (Unhovered):', JSON.stringify(areaRowInspection, null, 2));

    // Simulate mouseenter / hover on areaRow
    console.log('\n--> Simulating hover on Area Row...');
    const areaRowHoverInspection = await evaluate(`
      (() => {
        const areaRow = document.querySelector('#tour-area-row');
        // Dispatch mouseover/mouseenter
        areaRow.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
        areaRow.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));

        const addProjectBtn = areaRow.querySelector('button[title="Add Project"]');
        const actionsContainer = addProjectBtn ? addProjectBtn.parentElement : null;
        const containerStyle = actionsContainer ? window.getComputedStyle(actionsContainer) : null;

        return {
          containerOpacityOnHoverEvent: containerStyle ? containerStyle.opacity : null,
        };
      })()
    `);
    console.log('Area Row on JS Hover event:', JSON.stringify(areaRowHoverInspection, null, 2));

    console.log('\n--> Testing Click on "Add Project" icon on Area Row...');
    const addProjectClickResult = await evaluate(`
      (() => {
        const areaRow = document.querySelector('#tour-area-row');
        const addProjectBtn = areaRow.querySelector('button[title="Add Project"]');
        if (!addProjectBtn) return { error: 'Add Project button not found' };

        addProjectBtn.click();
        const projectInput = document.querySelector('input[placeholder="Project name..."]');
        return {
          inputFoundAfterClick: !!projectInput,
          inputIsFocused: projectInput === document.activeElement,
          parentFormTag: projectInput ? projectInput.parentElement.tagName : null
        };
      })()
    `);
    console.log('Result after clicking "Add Project":', JSON.stringify(addProjectClickResult, null, 2));

    console.log('\n--> Testing Click on "Delete Area" for Area with children (Work)...');
    networkRequests.length = 0; // Clear requests log
    const deleteAreaWithChildrenResult = await evaluate(`
      (async () => {
        window._confirmCalls = [];
        window._alertCalls = [];
        const areaRow = document.querySelector('#tour-area-row');
        const deleteAreaBtn = areaRow.querySelector('button[title="Delete Area"]');
        if (!deleteAreaBtn) return { error: 'Delete Area button not found' };

        deleteAreaBtn.click();
        await new Promise(r => setTimeout(r, 800));

        // Check if Work is still in DOM
        const workAreaNode = Array.from(document.querySelectorAll('span')).find(s => s.textContent.trim() === 'Work');
        return {
          confirmCalledWith: window._confirmCalls,
          alertCalledWith: window._alertCalls,
          workAreaStillInDOM: !!workAreaNode
        };
      })()
    `);
    console.log('Result of Deleting Area with children:', JSON.stringify(deleteAreaWithChildrenResult, null, 2));
    console.log('Network Requests during Delete Area (with children):', JSON.stringify(networkRequests, null, 2));

    console.log('\n======================================================');
    console.log('4. INSPECTION: Project Row Action Buttons (Add SubProject & Delete Project)');
    console.log('======================================================');
    const projectRowInspection = await evaluate(`
      (() => {
        const projectRow = document.querySelector('#tour-project-row');
        if (!projectRow) return { error: 'tour-project-row not found' };

        const addSubProjBtn = projectRow.querySelector('button[title="Add subproject"]');
        const delProjBtn = projectRow.querySelector('button[title="Delete Project"]');
        const actionsContainer = addSubProjBtn ? addSubProjBtn.parentElement : null;

        const containerStyle = actionsContainer ? window.getComputedStyle(actionsContainer) : null;

        return {
          projectRowClasses: projectRow.className,
          actionsContainerClasses: actionsContainer ? actionsContainer.className : null,
          containerOpacity: containerStyle ? containerStyle.opacity : null,
          hasAddSubProjBtn: !!addSubProjBtn,
          hasDelProjBtn: !!delProjBtn
        };
      })()
    `);
    console.log('Project Row Action Buttons:', JSON.stringify(projectRowInspection, null, 2));

    console.log('\n--> Testing Click on "Add subproject" on Project Row...');
    const addSubProjectClickResult = await evaluate(`
      (() => {
        const projectRow = document.querySelector('#tour-project-row');
        const addSubProjBtn = projectRow.querySelector('button[title="Add subproject"]');
        if (!addSubProjBtn) return { error: 'Add subproject button not found' };

        addSubProjBtn.click();
        const subProjInput = document.querySelector('input[placeholder="Subproject name..."]');
        return {
          inputFoundAfterClick: !!subProjInput,
          inputIsFocused: subProjInput === document.activeElement,
          parentFormTag: subProjInput ? subProjInput.parentElement.tagName : null
        };
      })()
    `);
    console.log('Result after clicking "Add subproject":', JSON.stringify(addSubProjectClickResult, null, 2));

    console.log('\n--> Testing Click on "Delete Project" on Project Row...');
    networkRequests.length = 0;
    const deleteProjectResult = await evaluate(`
      (async () => {
        window._confirmCalls = [];
        const projectRow = document.querySelector('#tour-project-row');
        const delProjBtn = projectRow.querySelector('button[title="Delete Project"]');
        if (!delProjBtn) return { error: 'Delete Project button not found' };

        delProjBtn.click();
        await new Promise(r => setTimeout(r, 800));

        const launchProjNode = Array.from(document.querySelectorAll('span')).find(s => s.textContent.trim() === 'Product Launch');
        return {
          confirmCalledWith: window._confirmCalls,
          launchProjStillInDOM: !!launchProjNode
        };
      })()
    `);
    console.log('Result of Deleting Project:', JSON.stringify(deleteProjectResult, null, 2));
    console.log('Network Requests during Delete Project:', JSON.stringify(networkRequests, null, 2));

    ws.close();
    chrome.kill();
    console.log('\nDiagnosis complete.');
  } catch (err) {
    console.error('Diagnosis error:', err);
    chrome.kill();
  } finally {
    server.close();
  }
}

runDiagnosis().catch(console.error);
