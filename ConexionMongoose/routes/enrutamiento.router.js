const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller');
const servicioEmail = require('../services/email.service'); 

// Vistas del sitio dentro de la API v1
router.get('/home', clienteController.home);
router.get('/contacto', clienteController.seccionCorreo); // <-- NUEVA SECCIÓN

// Procesamiento del correo
router.post('/enviar', async (req, res) => {
    try {
        const { email, asunto, comentarios } = req.body;
        const textoCompleto = `De: ${email}\n\nComentarios:\n${comentarios}`;

        await servicioEmail.sendEmail('david910.dm@gmail.com', asunto, textoCompleto);
        res.send('Correo enviado exitosamente a través de la API v1');
    } catch (error) {
        console.error("Error en la ruta /api/v1/enviar:", error);
        res.status(500).send('Error interno de la API al enviar el correo');
    }
});

// CRUD de Clientes
router.get('/clientes', clienteController.listarClientes);
router.get('/clientes/:correo', clienteController.consultarId); 
router.post('/clientes', clienteController.agregarCliente);
router.put('/clientes/:id', clienteController.actualizar);
router.delete('/clientes/:id', clienteController.eliminar);  

module.exports = router;