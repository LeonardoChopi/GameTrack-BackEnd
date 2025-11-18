import mongoose from "mongoose";

const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("✅ MongoDB conectado correctamente");
  } catch (error) {
    console.error("Error al conectar a la bd", error);
    process.exit(1); // Detener servidor si falla
  }
};

export default conectarDB;
