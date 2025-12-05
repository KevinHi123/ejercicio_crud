const Post = require('../models/Post');

// Crear Post
const crearPost = async (req, res) => {
    try {
        const post = new Post(req.body);
        const postGuardado = await post.save();
        res.status(201).json(postGuardado);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Listar Posts
const obtenerPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.json(posts);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Obtener Post por ID
const obtenerPostPorId = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ mensaje: 'Post no encontrado' });
        res.json(post);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

// Actualizar Post
const actualizarPost = async (req, res) => {
    try {
        const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!post) return res.status(404).json({ mensaje: 'Post no encontrado' });
        res.json(post);
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

// Eliminar Post
const eliminarPost = async (req, res) => {
    try {
        const post = await Post.findByIdAndDelete(req.params.id);
        if (!post) return res.status(404).json({ mensaje: 'Post no encontrado' });
        res.json({ mensaje: 'Post eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

module.exports = {
    crearPost,
    obtenerPosts,
    obtenerPostPorId,
    actualizarPost,
    eliminarPost
};
