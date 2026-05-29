const express = require("express");
const router = express.Router();
const Task = require("../models/Task"); // Importamos el modelo de la BD

// GET /getTasks - Obtener de MongoDB
router.get("/getTasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(400).json({ message: "Error al obtener las tareas" });
  }
});

// POST /addTask - Guardar en MongoDB
router.post("/addTask", async (req, res) => {
  const { title, description, date } = req.body;

  if (!title || !description || !date) {
    return res.status(400).json({ message: "Bad Request: Faltan parámetros obligatorios" });
  }

  try {
    const newTask = new Task({ title, description, date });
    await newTask.save(); // Guarda directo en la nube
    res.status(200).json(newTask);
  } catch (error) {
    res.status(400).json({ message: "Error al guardar la tarea" });
  }
});

// DELETE /removeTask/:id - Eliminar de MongoDB
router.delete("/removeTask/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Buscamos y eliminamos usando el ID de MongoDB (_id)
    const deletedTask = await Task.findByIdAndDelete(id);
    
    if (!deletedTask) {
      return res.status(400).json({ message: "Bad Request: No se encontró la tarea" });
    }
    
    res.status(200).json({ message: "Task removed" });
  } catch (error) {
    res.status(400).json({ message: "Bad Request: El parámetro ID es inválido" });
  }
});

module.exports = router;