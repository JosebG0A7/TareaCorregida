const mongoose = require("mongoose");

// Tu cadena de conexión a MongoDB Atlas (Base de datos: todoapp)
const MONGO_URI = "mongodb://jbarrientoslorenzana_db_user:Jose1234@ac-xxxxx-shard-00-00.mongodb.net:27017,ac-xxxxx-shard-00-01.mongodb.net:27017,ac-xxxxx-shard-00-02.mongodb.net:27017/todoapp?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin&retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("🚀 ¡Conexión exitosa a MongoDB Atlas!");
  } catch (error) {
    console.error("❌ Error al conectar a MongoDB:", error.message);
    process.exit(1); // Detiene la app si no se puede conectar
  }
};

module.exports = connectDB;