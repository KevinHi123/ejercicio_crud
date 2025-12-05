const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    precio: { type: Number, required: true },
    descripcion: { type: String },
    disponible: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Producto', productoSchema);
