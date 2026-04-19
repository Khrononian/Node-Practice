const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = './pages'
    
    res.setHeader('Content-Type', 'text/html');

    switch (req.url) {
        case '/':
            filePath += '/index.html';
            break;
        case '/about':
            filePath += '/about.html';
            break;
        case '/contact':
            filePath += '/contact.html';
            break;
        default:
            filePath += '/404.html';
            res.statusCode = 404;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.statusCode = 404;
        } else {
            res.statusCode = 200;
            res.end(content);
        }
    });

    console.log(`Request for ${filePath}`);
    console.log(req)
    console.log(req.url)
}) 

server.listen(8080, 'localhost', () => {
    console.log('Server running on port 8080');
});