import mongoose from "mongoose";
import logger from "../utils/logger.js";

const conectarDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://jovenescreativos:AngjYhQeY0KpTLuR@proyecto-final-jc.yhgniab.mongodb.net/LeonardoChopitea",
      {
        useNewUrlParser: true,
        useUnifiedTopology: true
      }
    );

    logger.info("Conexion correcta a la bd");
    logger.info("✅ MongoDB conectado correctamente");

  } catch (error) {
    logger.error("Error con las conexion a la bd", error);
    process.exit(1);
  }
};

export default conectarDB;