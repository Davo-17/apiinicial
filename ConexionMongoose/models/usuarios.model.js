const mongoose = require('../config/connectiondb');

const usuarioSchema = new mongoose.Schema({

    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: [true, 'El correo debe ser unico']
    },
    password: {
        type: String,
        default: '000000',
        trim: true,
        minlength: [7, 'Ingresaste una contraseña muy corta'],
        maxlength: [15, 'Ingresaste una contraseña muy larga'],

    },

    rol: {
        type: String,
        default: 'Invitado',
        enum: ['cliente', 'empleado', 'administrador'],

    }



 }, {versionKey:false});


module.exports = mongoose.model('usuario', usuarioSchema);

        
