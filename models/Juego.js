import mongoose from "mongoose";

const JuegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  genero: String,
  plataforma: String,
  horasJugadas: Number,
  completado: { type: Boolean, default: false },
  imagen: String,
});

export default mongoose.model("Juego", JuegoSchema);
