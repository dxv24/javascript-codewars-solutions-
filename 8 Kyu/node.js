const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    return res.end("Welcome to homepage");
  }

  if (url === "/create-user" && method === "POST") {
    return res.end("User created");
  }

  res.statusCode = 404;
  res.end("Page not found");
});

server.listen(3000);
