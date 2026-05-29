const mongoose = require("mongoose");

const MONGO_URI = "mongodb://jbarrientoslorenzana_db_user:Jose1234@ac-xxxxx-shard-00-00.mongodb.net:27017,ac-xxxxx-shard-00-01.mongodb.net:27017,ac-xxxxx-shard-00-02.mongodb.net:27017/todoapp?ssl=true&replicaSet=atlas-xxxxx-shard-0&authSource=admin&retryWrites=true&w=majority";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("🚀 ¡Conexión exitosa a MongoDB Atlas!");
  } catch (error) {
    console.error("❌ Error de conexión a la base de datos:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;