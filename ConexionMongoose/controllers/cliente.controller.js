const modeloCliente = require('../models/cliente.model');

exports.home = (req, res) => {
    res.render('pages/landing', {
        palabra: "¡Bienvenido a Top Mascotas!",
        mascotas: [
            { tagline: "El perro más fiel", born: "2021" },
            { tagline: "Un gato muy independiente", born: "2023" }
        ]
    });
};

exports.formulario = (req, res) => {
    res.render('pages/registrarcliente', { mensaje: "" });
}

// CORREGIDO: Ahora renderiza la vista index3.ejs pasándole los clientes
exports.listarClientes = async (req, res) => {
    try {
        const clientes = await modeloCliente.find();
        res.render('pages/index3', { clientes: clientes });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.consultarId = async (req, res) => {
    try {
        const cliente = await modeloCliente.findOne({ email: req.params.correo });
        res.json(cliente);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// CORREGIDO: Al terminar de agregar, te redirige automáticamente a la tabla
exports.agregarCliente = async (req, res) => {
    try {
        let clienteNuevo = {
            nombre: req.body.nombre,
            email: req.body.email,
            telefono: req.body.telefono
        }
        await modeloCliente.create(clienteNuevo);
        res.redirect('/api/v1/clientes');
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.actualizar = async (req, res) => {
    try {
        const clienteActualizado = await modeloCliente.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(clienteActualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.eliminar = async (req, res) => {
    try {
        await modeloCliente.findByIdAndDelete(req.params.id);      
        res.redirect('/api/v1/clientes');
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


exports.seccionCorreo = (req, res) => {
    
    res.render('pages/contacto'); 
};