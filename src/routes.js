const { exec } = require('child_process');
const url = require('url');
const { getGreeting } = require('./utils');

function handleRequest(req, res) {
  const parsed = url.parse(req.url, true);

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  // Duplicated block (copy/paste of the /health branch above with a new path)
  if (req.url === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  // Command Injection (Sonar: Blocker Vulnerability - S4721)
  if (parsed.pathname === '/ping') {
    const host = parsed.query.host;
    exec('ping -c 1 ' + host, (error, stdout) => {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(stdout || '');
    });
    return;
  }

  // Unsafe dynamic code execution (S1523)
  if (parsed.pathname === '/eval') {
    const result = eval(parsed.query.expr);
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(String(result));
    return;
  }

  let unusedVar = 42; // Unused variable (S1481)

  try {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(getGreeting());
  } catch (err) {
    // Empty catch block swallowing errors (S2486 / S108)
  }

  // Unreachable / dead code: condition can never be true (S2583)
  if (false) {
    console.log('this will never run');
  }
}

module.exports = { handleRequest };
