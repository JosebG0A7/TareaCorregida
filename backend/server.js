const express = require("express");
const cors = require("cors");
const connectDB = require("./db"); // Importamos conector de BD

const auth = require("./middleware/auth");
const taskRoutes = require("./routes/taskRoutes");
const goalRoutes = require("./routes/goalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// 🔌 Conectamos a MongoDB Atlas
connectDB();

app.get("/", (req, res) => {
  res.send("¡El backend con MongoDB Atlas está corriendo!");
});

app.use(auth);
app.use(taskRoutes);
app.use(goalRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});