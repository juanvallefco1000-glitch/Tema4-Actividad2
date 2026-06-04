const Task = require("../models/task.model");

async function getTasks(req, res) {
  const tasks = await Task.find();

  res.json({
    ok: true,
    environment: process.env.NODE_ENV,
    database: process.env.DB_NAME,
    data: tasks
  });
}

async function createTask(req, res) {
  const { title } = req.body || {};

  if (!title) {
    return res.status(400).json({
      ok: false,
      error: "El campo title es obligatorio"
    });
  }

  const task = await Task.create({
    title,
    environment: process.env.NODE_ENV
  });

  res.status(201).json({
    ok: true,
    environment: process.env.NODE_ENV,
    database: process.env.DB_NAME,
    data: task
  });
}

module.exports = {
  getTasks,
  createTask
};