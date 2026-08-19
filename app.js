const http = require('http');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    res.end(`
        <html>
            <head>
                <title>Jenkins Demo App</title>
            </head>
            <body>
                <h1>Jenkins Demo Application</h1>
                <p>Application is running successfully!</p>
            </body>
        </html>
    `);
});

server.listen(port, hostname, () => {
    console.log(`App running at http://${hostname}:${port}`);
});
