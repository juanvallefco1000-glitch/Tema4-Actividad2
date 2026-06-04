const express = require("express");
const morgan = require("morgan");

const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API con Docker Compose y variables de entorno",
    environment: process.env.NODE_ENV,
    project: process.env.PROJECT_NAME,
    database: process.env.DB_NAME
  });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    status: "ok",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
});

app.use("/tasks", taskRoutes);

module.exports = app;