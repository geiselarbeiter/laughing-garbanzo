const http = require("http");
const fs = require("fs");
const html = fs.readFileSync(__dirname + "/index.html");

http.createServer((req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" });
  res.end(req.method === "HEAD" ? undefined : html);
}).listen(process.env.PORT || 3000);
