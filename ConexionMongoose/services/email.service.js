const nodemailer = require("nodemailer");
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,             
  secure: false,         
  auth: {
    user: `${process.env.GUSER}`,
    pass: `${process.env.GPASS}`,
  },
  // CORRECCIÓN AQUÍ: Le decimos a Node que confíe en el certificado interceptado por tu red/antivirus
  tls: {
    rejectUnauthorized: false
  },
  connectionTimeout: 10000, 
  greetingTimeout: 10000,
  socketTimeout: 10000
});

// Forzar la conexión por IPv4 de forma interna
transporter.options.dnsLookup = (hostname, options, callback) => {
  require('dns').lookup(hostname, { family: 4 }, callback);
};

exports.sendEmail = async (email, subject, text) => {
 const mailOptions = {
   from: `${process.env.GUSER}`,
   to: email,
   subject: subject,
   text: text,
 };

 try {
   console.log("=> Intentando conectar a Gmail a través de IPv4...");
   const info = await transporter.sendMail(mailOptions);
   console.log("✅ Correo enviado con éxito: " + info.response);
   return info;
 } catch (err) {
   console.error("Error dentro de Nodemailer:", err);
   throw err;
 }
};