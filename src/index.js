const http = require("http");
const { app } = require("./app");
const { startAllJobs } = require("./jobs");

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server Running At:${PORT}`);

  startAllJobs(); // cron-job started when server is up
});
