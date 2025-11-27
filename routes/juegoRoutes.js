import { Router } from "express";
import {
  obtenerJuegos,
  crearJuego,
  actualizarJuego,
  eliminarJuego
} from "../controllers/juegoController.js";

const router = Router();

router.get("/", obtenerJuegos);
router.post("/", crearJuego);
router.put("/:id", actualizarJuego);
router.delete("/:id", eliminarJuego);

export default router;
