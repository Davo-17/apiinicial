require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const clienteController = require('./controllers/cliente.controller');

const app = express();

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const enrutamiento = require('./routes/enrutamiento.router');
app.use('/api/v1', enrutamiento);

app.get('/', (req, res) => {
    res.redirect('/api/v1/home');
});

function connect() {
    const URI = 'mongodb+srv://davidSinitave:bmbrfsToy5cU5PJR@cluster0.txwfueb.mongodb.net/prueba107';
    mongoose.connect(URI)
        .then(() => console.log('Conectado con exito a MongoDB Atlas'))
        .catch((err) => console.error('Error al conectar a MongoDB:', err));
}
connect();

const PORT = process.env.PORT || 9090;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});