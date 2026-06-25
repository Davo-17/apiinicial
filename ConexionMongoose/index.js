
require('dotenv').config();

const express = require('express');
const clienteController = require('./controllers/cliente.controller');
const mongoose = require('mongoose');

const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: false }));

function connect() {
    const URI = 'mongodb+srv://davidSinitave:bmbrfsToy5cU5PJR@cluster0.txwfueb.mongodb.net/prueba107';
    mongoose.connect(URI)
        .then(() => console.log('Conectado con éxito a MongoDB Atlas'))
        .catch((err) => console.error('Error al conectar a MongoDB:', err));
}
connect();


app.get('/', (req, res) => {
    res.send('El servidor de Express está funcionando correctamente. Ve a /clientes para ver los datos.');
});


app.get('/clientes', clienteController.listarClientes);
app.get('/clientes/:correo', clienteController.consultarId);
app.post('/clientes', clienteController.agregarCliente);
// app.put('/clientes/:correo', clienteController.actualizar);


const PORT = process.env.PORT || 9090;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});