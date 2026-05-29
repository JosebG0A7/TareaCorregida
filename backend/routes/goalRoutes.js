const express = require("express");
const router = express.Router();
const Goal = require("../models/Goal");

// GET /getGoals - Obtener de MongoDB
router.get("/getGoals", async (req, res) => {
  try {
    const goals = await Goal.find();
    res.status(200).json(goals);
  } catch (error) {
    res.status(400).json({ message: "Error al obtener las metas" });
  }
});

// POST /addGoal - Guardar en MongoDB
router.post("/addGoal", async (req, res) => {
  const { title, description, date } = req.body;

  if (!title || !description || !date) {
    return res.status(400).json({ message: "Bad Request: Faltan parámetros obligatorios" });
  }

  try {
    const newGoal = new Goal({ title, description, date });
    await newGoal.save();
    res.status(200).json(newGoal);
  } catch (error) {
    res.status(400).json({ message: "Error al guardar la meta" });
  }
});

// DELETE /removeGoal/:id - Eliminar de MongoDB
router.delete("/removeGoal/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedGoal = await Goal.findByIdAndDelete(id);
    
    if (!deletedGoal) {
      return res.status(400).json({ message: "Bad Request: No se encontró la meta" });
    }
    
    res.status(200).json({ message: "Goal removed" });
  } catch (error) {
    res.status(400).json({ message: "Bad Request: El parámetro ID es inválido" });
  }
});

module.exports = router;