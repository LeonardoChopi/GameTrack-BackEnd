import Juego from "../models/Juego.js";

// GET - obtener todos los juegos
export const obtenerJuegos = async (req, res) => {
  try {
    const juegos = await Juego.find();
    res.json(juegos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener juegos" });
  }
};

// POST - crear un juego
export const crearJuego = async (req, res) => {
  try {
    const juego = new Juego(req.body);
    await juego.save();
    res.json(juego);
  } catch (error) {
    res.status(500).json({ error: "Error al crear juego" });
  }
};

// PUT - actualizar un juego
export const actualizarJuego = async (req, res) => {
  try {
    const juego = await Juego.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(juego);
  } catch (error) {
    res.status(500).json({ error: "Error al actualizar juego" });
  }
};

// DELETE - eliminar un juego
export const eliminarJuego = async (req, res) => {
  try {
    await Juego.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Juego eliminado" });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar juego" });
  }
};
