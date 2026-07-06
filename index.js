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
// Base de datos temporal de clientes
let clientes = [];

// Base de datos temporal de productos
let productos = [];

// Base de datos temporal de facturas
let facturas = [];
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
// ===============================
// CLIENTES
// ===============================

// Consultar clientes
app.get('/api/clientes', (req, res) => {
    res.json(clientes);
});

// Registrar cliente
app.post('/api/clientes', (req, res) => {

    const { nombre, cedula, telefono, correo } = req.body;

    if (!nombre || !cedula) {
        return res.status(400).json({
            mensaje: "Nombre y cédula son obligatorios"
        });
    }

    const nuevoCliente = {
        id: clientes.length + 1,
        nombre,
        cedula,
        telefono,
        correo
    };

    clientes.push(nuevoCliente);

    res.status(201).json({
        mensaje: "Cliente registrado correctamente",
        cliente: nuevoCliente
    });

});
// ===============================
// PRODUCTOS
// ===============================

// Consultar productos
app.get('/api/productos', (req, res) => {
    res.json(productos);
});

// Registrar producto
app.post('/api/productos', (req, res) => {

    const { nombre, marca, referencia, precio, stock } = req.body;

    if (!nombre || !marca || !precio) {
        return res.status(400).json({
            mensaje: "Nombre, marca y precio son obligatorios"
        });
    }

    const nuevoProducto = {
        id: productos.length + 1,
        nombre,
        marca,
        referencia,
        precio,
        stock
    };

    productos.push(nuevoProducto);

    res.status(201).json({
        mensaje: "Producto registrado correctamente",
        producto: nuevoProducto
    });

});
// ===============================
// FACTURAS
// ===============================

// Consultar facturas
app.get('/api/facturas', (req, res) => {
    res.json(facturas);
});

// Registrar factura
app.post('/api/facturas', (req, res) => {

    const { cliente, producto, cantidad, total } = req.body;

    if (!cliente || !producto || !cantidad || !total) {
        return res.status(400).json({
            mensaje: "Todos los campos son obligatorios"
        });
    }

    const nuevaFactura = {
        id: facturas.length + 1,
        cliente,
        producto,
        cantidad,
        total,
        fecha: new Date()
    };

    facturas.push(nuevaFactura);

    res.status(201).json({
        mensaje: "Factura registrada correctamente",
        factura: nuevaFactura
    });

});