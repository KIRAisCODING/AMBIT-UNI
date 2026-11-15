const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 3897;
const DEBUG_PORT = 9227;
const staticDir = path.resolve(__dirname, '../backend/public');

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = url.pathname;

  if (pathname.startsWith('/assets/')) {
    const filePath = path.join(staticDir, pathname);
    if (fs.existsSync(filePath)) {
      const ext = path.extname(filePath);
      const mime = ext === '.js' ? 'application/javascript' : ext === '.css' ? 'text/css' : 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime });
      return fs.createReadStream(filePath).pipe(res);
    }
  }

  if (pathname === '/api/auth/session') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      user: { id: 'usr_diag', name: 'Diag', email: 'diag@test.com' },
      expires: new Date(Date.now() + 86400000).toISOString(),
    }));
  }
  if (pathname === '/api/settings') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ userName: 'Diag', userEmail: 'diag@test.com', onboardingCompleted: true }));
  }
  if (pathname === '/api/sidebar' || pathname === '/api/areas') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify([
      { id: 'area_1', name: 'Work', projects: [{ id: 'p_1', name: 'Project 1', subProjects: [] }] }
    ]));
  }
  if (pathname === '/api/tasks' || pathname === '/api/inbox' || pathname === '/api/notes' || pathname === '/api/habits' || pathname === '/api/dashboard' || pathname === '/api/calendar' || pathname === '/api/analytics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify([]));
  }

  const indexPath = path.join(staticDir, 'index.html');
  res.writeHead(200, { 'Content-Type': 'text/html' });
  fs.createReadStream(indexPath).pipe(res);
});

async function run() {
  await new Promise(r => server.listen(PORT, r));
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--window-size=1440,900',
    `--remote-debugging-port=${DEBUG_PORT}`,
    '--no-sandbox',
    '--disable-gpu',
    `http://localhost:${PORT}/`,
  ]);

  await new Promise(r => setTimeout(r, 1500));
  const listRes = await fetch(`http://localhost:${DEBUG_PORT}/json/list`);
  const listData = await listRes.json();
  const page = listData.find(t => t.type === 'page');

  const WebSocket = require(path.join(__dirname, '../backend/node_modules/ws'));
  const ws = new WebSocket(page.webSocketDebuggerUrl);

  await new Promise(r => ws.on('open', r));

  let msgId = 1;
  const send = (method, params = {}) => {
    return new Promise((res) => {
      const id = msgId++;
      const handler = (m) => {
        const d = JSON.parse(m.toString());
        if (d.id === id) {
          ws.removeListener('message', handler);
          res(d.result);
        }
      };
      ws.on('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  const evalCode = async (expr) => {
    const res = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    return res?.result?.value;
  };

  await new Promise(r => setTimeout(r, 2000));

  // Get coordinates of Area Row
  const areaBox = await evalCode(`
    (() => {
      const row = document.querySelector('#tour-area-row');
      const rect = row.getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, rect };
    })()
  `);
  console.log('Area row box:', areaBox);

  // Send real CDP mouseMoved event
  await send('Input.dispatchMouseEvent', {
    type: 'mouseMoved',
    x: Math.round(areaBox.x),
    y: Math.round(areaBox.y)
  });

  await new Promise(r => setTimeout(r, 200));

  // Check computed opacity of actions container
  const hoverCheck = await evalCode(`
    (() => {
      const row = document.querySelector('#tour-area-row');
      const addProjectBtn = row.querySelector('button[title="Add Project"]');
      const container = addProjectBtn ? addProjectBtn.parentElement : null;
      return {
        containerOpacity: container ? window.getComputedStyle(container).opacity : null,
        addProjBtnRect: addProjectBtn ? addProjectBtn.getBoundingClientRect() : null
      };
    })()
  `);
  console.log('Hover check via CDP mouseMoved:', hoverCheck);

  ws.close();
  chrome.kill();
  server.close();
}

run().catch(console.error);
