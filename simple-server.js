const http = require('http');

const server = http.createServer((req,res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type','text/plain');
    res.end("Hello From Node.js server");
});

server.listen(port,hostname, () => {
    console.log(`Server running on http://${hostname}:${port}/`);
})