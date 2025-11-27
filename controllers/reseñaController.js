import Reseña from '../models/Reseña.js';

// Obtener todas las reseñas
export const obtenerReseñas = async (req, res) => {
  try {
    const reseñas = await Reseña.find().populate('juegoId').sort({ createdAt: -1 });
    res.json(reseñas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener reseñas', error: error.message });
  }
};

// Obtener reseñas por juego
export const obtenerReseñasPorJuego = async (req, res) => {
  try {
    const reseñas = await Reseña.find({ juegoId: req.params.juegoId }).sort({ createdAt: -1 });
    res.json(reseñas);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener reseñas', error: error.message });
  }
};

// Obtener una reseña por ID
export const obtenerReseñaPorId = async (req, res) => {
  try {
    const reseña = await Reseña.findById(req.params.id).populate('juegoId');
    if (!reseña) {
      return res.status(404).json({ mensaje: 'Reseña no encontrada' });
    }
    res.json(reseña);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener reseña', error: error.message });
  }
};

// Crear una nueva reseña
export const crearReseña = async (req, res) => {
  try {
    const nuevaReseña = new Reseña(req.body);
    const reseñaGuardada = await nuevaReseña.save();
    res.status(201).json(reseñaGuardada);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear reseña', error: error.message });
  }
};

// Actualizar una reseña
export const actualizarReseña = async (req, res) => {
  try {
    const reseñaActualizada = await Reseña.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!reseñaActualizada) {
      return res.status(404).json({ mensaje: 'Reseña no encontrada' });
    }
    res.json(reseñaActualizada);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar reseña', error: error.message });
  }
};

// Eliminar una reseña
export const eliminarReseña = async (req, res) => {
  try {
    const reseñaEliminada = await Reseña.findByIdAndDelete(req.params.id);
    if (!reseñaEliminada) {
      return res.status(404).json({ mensaje: 'Reseña no encontrada' });
    }
    res.json({ mensaje: 'Reseña eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar reseña', error: error.message });
  }
};