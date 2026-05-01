const http=require("http");
const PORT = 3000;
const server=http.createServer((req,res)=>{
    if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('get request');
    }
    else if (req.method === 'POST' && req.url === '/submit') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Route not found');

})
server.listen(PORT, () => {
    console.log("server started");
}); 