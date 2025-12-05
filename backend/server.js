const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const conectarDB = require('./config/database');

const app = express();
const port = 3000;

// Conectar a MongoDB
conectarDB();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Ruta raíz
app.get('/', (req, res) => {
    res.send('API funcionando correctamente');
});

// Importar rutas
const productoRoutes = require('./routes/productoRoutes');
app.use('/api/productos', productoRoutes);

// Servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
