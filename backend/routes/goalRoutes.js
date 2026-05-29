const express = require("express");
const router = express.Router();
const Goal = require("../models/Goal");

router.get("/getGoals", async (req, res) => {
  try {
    const goals = await Goal.find();
    res.status(200).json(goals);
  } catch (error) {
    res.status(400).json({ message: "Error al obtener las metas" });
  }
});

router.post("/addGoal", async (req, res) => {
  const { title, description, date } = req.body;
  if (!title || !description || !date) {
    return res.status(400).json({ message: "Bad Request: Faltan parámetros" });
  }
  try {
    const newGoal = new Goal({ title, description, date });
    await newGoal.save();
    res.status(200).json(newGoal);
  } catch (error) {
    res.status(400).json({ message: "Error al insertar la meta" });
  }
});

router.delete("/removeGoal/:id", async (req, res) => {
  try {
    const deletedGoal = await Goal.findByIdAndDelete(req.params.id);
    if (!deletedGoal) {
      return res.status(400).json({ message: "Bad Request: No se encontró el ID" });
    }
    res.status(200).json({ message: "Goal removed" });
  } catch (error) {
    res.status(400).json({ message: "Bad Request: ID inválido" });
  }
});

module.exports = router;