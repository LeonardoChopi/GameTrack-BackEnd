import mongoose from "mongoose";

const ReseñaSchema = new mongoose.Schema({
  juegoId: { type: mongoose.Schema.Types.ObjectId, ref: "Juego", required: true },
  estrellas: { type: Number, min: 1, max: 5 },
  comentario: String,
  fecha: { type: Date, default: Date.now },
});

export default mongoose.model("Reseña", ReseñaSchema);
