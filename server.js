const http = require("http");

const server = http.createServer(function (req, res) {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.write("<h1 style='color:red'>Hello Node!!!!</h1>\n");
    res.end();
});

server.listen(3000, ()=>{
    console.log('server is running on http://localhost:3000/')
});
