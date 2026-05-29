const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

router.get("/getTasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(400).json({ message: "Error al obtener las tareas" });
  }
});

router.post("/addTask", async (req, res) => {
  const { title, description, date } = req.body;
  if (!title || !description || !date) {
    return res.status(400).json({ message: "Bad Request: Faltan parámetros" });
  }
  try {
    const newTask = new Task({ title, description, date });
    await newTask.save();
    res.status(200).json(newTask);
  } catch (error) {
    res.status(400).json({ message: "Error al insertar la tarea" });
  }
});

router.delete("/removeTask/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(400).json({ message: "Bad Request: No se encontró el ID" });
    }
    res.status(200).json({ message: "Task removed" });
  } catch (error) {
    res.status(400).json({ message: "Bad Request: ID inválido" });
  }
});

module.exports = router;