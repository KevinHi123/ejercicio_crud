const Producto = require('../models/Producto');

// Crear producto
const crearProducto = async (req, res) => {
    try {
        const producto = new Producto(req.body);
        const productoGuardado = await producto.save();
        res.status(201).json(productoGuardado);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Listar productos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Obtener producto por ID
const obtenerProductoPorId = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
        res.json(producto);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });

        console.log("RESPUESTA QUE SE ENVÍA DESDE EL BACKEND:", { mensaje: "Producto actualizado", producto });

        res.json({ mensaje: "Producto actualizado", producto });  // <-- respuesta real
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};


// Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndDelete(req.params.id);
        if (!producto) return res.status(404).json({ mensaje: 'Producto no encontrado' });
        res.json({ mensaje: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

module.exports = {
    crearProducto,
    obtenerProductos,
    obtenerProductoPorId,
    actualizarProducto,
    eliminarProducto
};
