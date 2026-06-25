
const mongoose = require('mongoose');

const URI = 'mongodb+srv://davidSinitave:bmbrfsToy5cU5PJR@cluster0.txwfueb.mongodb.net/prueba107';
mongoose.connect(URI)

module.exports = mongoose;