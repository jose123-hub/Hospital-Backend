const express = require('express');
const conectarDB = require('./config/db');
const cors = require('cors');
require('dotenv').config();

const inventarioRoutes = require('./routes/inventarioRoutes');

const app = express();

conectarDB();

app.use(cors());
app.use(express.json()); 

app.use('/api/inventario', inventarioRoutes);

// Ruta de prueba inicial
app.get('/', (req, res) => {
    res.send('API del Sistema Hospitalario - Módulo Inventario funcionando');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});