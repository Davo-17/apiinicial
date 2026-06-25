
const modeloCliente = require('../models/cliente.model');


exports.listarClientes = async (req,res)=>{
    try{
        const clientes = await modeloCliente.find();
        res.json(clientes);
    }catch(error){
        res.status(500).json({error: error.message});
    }
}

exports.consultarId = async (req,res)=>{
    try {
        const cliente = await modeloCliente.findOne({email: req.params.correo});
        res.json(cliente);
    }catch(error){
        res.status(500).json({error: error.message});
    }
}

exports.agregarCliente = async (req,res)=>{
  try {
    let clienteNuevo = {
        nombre: req.body.nombre,
        email: req.body.email,
        telefono: req.body.telefono
    }
    const cliente = await modeloCliente.insertOne(clienteNuevo);
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

