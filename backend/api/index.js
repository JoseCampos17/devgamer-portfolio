const http = require('http');
const url = require('url');

// Simple in-memory database
const users = new Map();
const quotations = new Map();

const server = http.createServer((req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Health check
  if (pathname === '/api/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok', message: 'DevGamer API is running' }));
    return;
  }

  // Get all users
  if (pathname === '/api/users' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(Array.from(users.values())));
    return;
  }

  // Create user
  if (pathname === '/api/users' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const user = JSON.parse(body);
        user.id = Date.now().toString();
        users.set(user.id, user);
        res.writeHead(201);
        res.end(JSON.stringify(user));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // Get user by ID
  const userMatch = pathname.match(/^\/api\/users\/(.+)$/);
  if (userMatch && req.method === 'GET') {
    const userId = userMatch[1];
    const user = users.get(userId);
    if (user) {
      res.writeHead(200);
      res.end(JSON.stringify(user));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ error: 'User not found' }));
    }
    return;
  }

  // Get all quotations
  if (pathname === '/api/quotations' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(Array.from(quotations.values())));
    return;
  }

  // Create quotation
  if (pathname === '/api/quotations' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const quotation = JSON.parse(body);
        quotation.id = Date.now().toString();
        quotations.set(quotation.id, quotation);
        res.writeHead(201);
        res.end(JSON.stringify(quotation));
      } catch (e) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  // 404
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`✅ DevGamer API running on http://localhost:${PORT}`);
});
