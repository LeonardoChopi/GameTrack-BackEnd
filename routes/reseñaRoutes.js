import { Router } from "express";
import {
  obtenerReseñas,
  crearReseña,
  actualizarReseña,
  eliminarReseña
} from "../controllers/reseñaController.js";

const router = Router();

router.get("/:juegoId", obtenerReseñas);
router.post("/", crearReseña);
router.put("/:id", actualizarReseña);
router.delete("/:id", eliminarReseña);

export default router;
