// Importamos Express
const express = require('express');

// Creamos la app
const app = express();

// Puerto del servidor
const PORT = 3000;

// Permitir JSON en las peticiones
app.use(express.json());

// Base de datos temporal
let usuarios = [];

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('¡Mi API está funcionando correctamente!');
});

// ===============================
// REGISTER (REGISTRO DE USUARIO)
// ===============================
app.post('/api/register', (req, res) => {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    usuarios.push({ usuario, password });

    res.status(201).json({
        mensaje: "Usuario registrado correctamente"
    });
});

// ===============================
// LOGIN (INICIO DE SESIÓN)
// ===============================
app.post('/api/login', (req, res) => {
    const { usuario, password } = req.body;

    // Validamos que lleguen los datos
    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    // Buscar usuario en la base de datos temporal
    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    // Si no existe
    if (!usuarioEncontrado) {
        return res.status(401).json({
            mensaje: "Error en la autenticación"
        });
    }

    // Si existe
    res.status(200).json({
        mensaje: "Autenticación satisfactoria"
    });
});
// ===============================
// INICIAR SERVIDOR
// ===============================
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});