const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 3898;
const DEBUG_PORT = 9228;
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
      { id: 'area_1', name: 'Work', projects: [] }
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

  // Listen to console logs
  ws.on('message', (m) => {
    const d = JSON.parse(m.toString());
    if (d.method === 'Runtime.consoleAPICalled') {
      console.log('[BROWSER CONSOLE]', d.params.type, d.params.args.map(a => a.value || a.description));
    }
    if (d.method === 'Runtime.exceptionThrown') {
      console.log('[BROWSER EXCEPTION]', d.params.exceptionDetails);
    }
  });
  await send('Runtime.enable');

  await new Promise(r => setTimeout(r, 2000));

  // Trace what happens on clicking Add new Area
  console.log('Investigating Add new Area click in detail:');
  const details = await evalCode(`
    (async () => {
      const btn = document.querySelector('button[title="Add new Area"]');
      console.log('Button found:', !!btn);
      
      // Attach spy
      let nativeClickFired = false;
      btn.addEventListener('click', (e) => {
        nativeClickFired = true;
        console.log('Native click listener on button triggered! Event details:', {
          isTrusted: e.isTrusted,
          bubbles: e.bubbles,
          targetTag: e.target.tagName
        });
      });

      console.log('Triggering btn.click()...');
      btn.click();

      // Check immediately
      const immediateInput = document.querySelector('input[placeholder="New Area name..."]');
      console.log('Immediate input found after click:', !!immediateInput);

      // Wait 100ms
      await new Promise(r => setTimeout(r, 100));
      const after100ms = document.querySelector('input[placeholder="New Area name..."]');
      console.log('Input found after 100ms:', !!after100ms);

      // Wait 300ms (note the 200ms blur timeout!)
      await new Promise(r => setTimeout(r, 300));
      const after300ms = document.querySelector('input[placeholder="New Area name..."]');
      console.log('Input found after 300ms:', !!after300ms);

      return {
        nativeClickFired,
        immediateInput: !!immediateInput,
        after100ms: !!after100ms,
        after300ms: !!after300ms,
        activeElement: document.activeElement ? document.activeElement.tagName + '.' + document.activeElement.className : null
      };
    })()
  `);
  console.log('Details:', details);

  ws.close();
  chrome.kill();
  server.close();
}

run().catch(console.error);
