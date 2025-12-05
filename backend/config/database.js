const mongoose = require('mongoose');

const conectarDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/miBaseDeDatos');
    console.log('MongoDB conectado correctamente');
  } catch (error) {
    console.log('Error al conectar MongoDB:', error);
  }
};

module.exports = conectarDB;
