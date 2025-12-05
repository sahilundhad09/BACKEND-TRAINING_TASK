const express = require("express");
const session = require("express-session");
const createRoutes = require("./routes");

const app = express();

app.use(express.json()); // to parse JSON request

app.use(
  session({
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24, // 1 day validity for cookie
    },
  })
);

//test connection
app.get("/connection", (req, res) => {
  res.json({ status: "ok" });
});

//API Routing
createRoutes(app);

module.exports = { app };
