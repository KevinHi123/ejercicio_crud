const Tarea = require('../models/Tarea');

// Crear Tarea
const crearTarea = async (req, res) => {
    try {
        const tarea = new Tarea(req.body);
        const tareaGuardada = await tarea.save();
        res.status(201).json(tareaGuardada);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Listar tareas
const obtenerTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Obtener tarea por ID
const obtenerTareaPorId = async (req, res) => {
    try {
        const tarea = await Tarea.findById(req.params.id);
        if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
        res.json(tarea);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Actualizar tarea
const actualizarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
        res.json(tarea);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Eliminar tarea
const eliminarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndDelete(req.params.id);
        if (!tarea) return res.status(404).json({ mensaje: 'Tarea no encontrada' });
        res.json({ mensaje: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

module.exports = {
    crearTarea,
    obtenerTareas,
    obtenerTareaPorId,
    actualizarTarea,
    eliminarTarea
};
