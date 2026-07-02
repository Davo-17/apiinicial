require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const clienteController = require('./controllers/cliente.controller');
const servicioController = require('./controllers/servicio.controller');
const servicioEmail = require('./services/email.service');

const app = express();

app.set('view engine', 'ejs');

// Middlewares obligatorios (Cargados al inicio para poder leer req.body)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static('public'));

// Ruta para procesar el formulario de la landing y enviar el correo
app.post('/enviar', async (req, res) => {
    try {
        const { email, asunto, comentarios } = req.body;

        console.log(`[Servidor] Recibido mensaje de: ${email}. Enviando a administración...`);

        // Armamos un texto que incluya quién te escribe y qué te comentó
        const textoCompleto = `De: ${email}\n\nComentarios:\n${comentarios}`;

        // Ponemos tu correo fijo como DESTINATARIO
        await servicioEmail.sendEmail(
            'david910.dm@gmail.com', // <--- AQUÍ pones el correo donde quieres recibirlo
            asunto,
            textoCompleto
        );

        res.send('Correo enviado');
    } catch (error) {
        console.error("Error en la ruta /enviar:", error);
        res.status(500).send('Error al enviar correo');
    }
});

// Rutas generales y enrutador secundario
const enrutamiento = require('./routes/enrutamiento.router');
app.use('/api/v1', enrutamiento);

app.get('/', (req, res) => {
    res.redirect('/api/v1/home');
});

// Ruta de la Landing Page
app.get('/landing', (req, res) => {
    res.render('pages/landing');
});

function connect() {
    const URI = 'mongodb+srv://davidSinitave:bmbrfsToy5cU5PJR@cluster0.txwfueb.mongodb.net/prueba107';
    mongoose.connect(URI)
        .then(() => console.log('Conectado con exito a MongoDB Atlas'))
        .catch((err) => console.error('Error al conectar a MongoDB:', err));
}
connect();

// Configurado en el puerto 9999
const PORT = process.env.PORT || 9999;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});