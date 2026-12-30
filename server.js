const http = require('node:http');
const fs = require('node:fs');
const WebSocket = require('ws');

const hostname = '::';
const port = 3000;

const html = fs.readFileSync('./index.html');

const clients = new Map();
let nextId = 1;

const song_requests = [];

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/requests') {
        let raw = '';
        req.setEncoding('utf8');
        req.on('data', (chunk) => { raw += chunk; });
        req.on('end', () => {
            let body;
            try {
                body = JSON.parse(raw);
            } catch {
                res.statusCode = 400;
                res.end('Invalid JSON\n');
                return;
            }
            console.log('Received request:', body);

            // TODO 1: validate the fields (text, client_id, room_id, request_id)

            // TODO 2: check if request_id was already seen

            // TODO 3: add a server timestamp and save the request to song_requests

            // TODO 4: return the right reply (replace this placeholder)
            res.statusCode = 501;
            res.end('Not implemented yet\n');
        });
        return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end(html);
});


const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {

  const id = nextId++;
  clients.set(id, ws);
  console.log(`New client connected: ${id} `);
  const welcome = { type: 'welcome', id: id };
  
  
  // Send a welcome message to the client
  ws.send(JSON.stringify(welcome));

  // Message event handler
  ws.on('message', (message) => {
    console.log(`Received: ${message}`);

    // requestAck message
    const requestAck = { type: 'requestAck', msg: `Server received: ${message}`};

    // Echo the message back to the client
    ws.send(JSON.stringify(requestAck));
  });

  // Close event handler
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

server.listen(port, hostname, () => {
    console.log(`listening on port ${port}`);
});




