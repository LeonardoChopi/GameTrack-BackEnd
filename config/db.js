import mongoose from "mongoose";

const conectarDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://jovenescreativos:AngjYhQeY0KpTLuR@proyecto-final-jc.yhgniab.mongodb.net/LeonardoChopitea"
    );
    console.log("MongoDB conectado correctamente");
  } catch (error) {
    console.error("Error al conectar MongoDB:", error);
    process.exit(1);
  }
};

export default conectarDB;
