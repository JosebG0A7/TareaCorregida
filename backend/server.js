const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const auth = require("./middleware/auth");
const taskRoutes = require("./routes/taskRoutes");
const goalRoutes = require("./routes/goalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// La conexión ocurre al iniciar el backend
connectDB();

app.use(auth);
app.use(taskRoutes);
app.use(goalRoutes);

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});