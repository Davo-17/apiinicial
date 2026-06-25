const mongoose = require('mongoose');

const clienteSchema = new mongoose.Schema({

  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  telefono: { type: String }
},{versionKey:false});

module.exports = mongoose.model('cliente', clienteSchema);

