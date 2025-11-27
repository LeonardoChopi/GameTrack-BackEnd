import express from "express";
import cors from "cors";
import conectarDB from "./config/db.js";

import juegoRoutes from "./routes/juegoRoutes.js";
import reseñaRoutes from "./routes/reseñaRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

conectarDB();

app.use("/api/juegos", juegoRoutes);
app.use("/api/resenas", reseñaRoutes);

app.listen(4000, () => console.log("Servidor backend en puerto 4000"));
