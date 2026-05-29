const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true }
}, { versionKey: false }); // Quita el campo __v automático de Mongoose

module.exports = mongoose.model("Task", TaskSchema);