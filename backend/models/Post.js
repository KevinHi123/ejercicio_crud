const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    contenido: { type: String, required: true },
    autor: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
