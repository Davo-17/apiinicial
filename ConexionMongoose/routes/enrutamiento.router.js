const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/cliente.controller');


router.get('/home', clienteController.home);


router.get('/formulario', clienteController.formulario);



router.get('/clientes', clienteController.listarClientes);

router.get('/clientes/:correo', clienteController.consultarId); 

router.post('/clientes', clienteController.agregarCliente);
router.put('/clientes/:id', clienteController.actualizar);
router.delete('/clientes/:id', clienteController.eliminar);  

module.exports = router;

router.get('/clientes', clienteController.listarClientes)
router.get('/clientes/:id', clienteController.consultarId)
router.post('/clientes', clienteController.agregarCliente)
router.put('/clientes/:id', clienteController.actualizar)
router.delete('/clientes/:id', clienteController.eliminar)  

module.exports = router;