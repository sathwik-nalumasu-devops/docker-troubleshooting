const http = require("http");

const APP_MODE = process.env.APP_MODE || "development";
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`<h1>Day 21 - ${APP_MODE} Mode</h1>`);
});

if (require.main === module) {
    server.listen(PORT, "0.0.0.0", () => {
        console.log(`Application running on port ${PORT}`);
        console.log(`Application mode: ${APP_MODE}`);
    });
}

module.exports = server;