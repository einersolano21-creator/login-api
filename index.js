// Importamos Express
const express = require('express');
const cors = require('cors');
const path = require('path');

// Creamos la aplicación
const app = express();

// Puerto del servidor
const PORT = 3000;

// Permitir JSON
app.use(express.json());

// Configuración CORS
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));

// Servir archivos del frontend
app.use(express.static(path.join(__dirname, 'public')));


// ===============================
// BASES DE DATOS TEMPORALES
// ===============================

let usuarios = [];
let usuariosSistema = [];
let clientes = [];
let productos = [];
let facturas = [];


// ===============================
// RUTA DE PRUEBA
// ===============================

app.get('/', (req, res) => {
    res.send('¡Mi API está funcionando correctamente!');
});


// ===============================
// REGISTER (REGISTRO)
// ===============================

app.post('/api/register', (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    usuarios.push({
        usuario,
        password
    });

    res.status(201).json({
        mensaje: "Usuario registrado correctamente"
    });

});


// ===============================
// LOGIN
// ===============================

app.post('/api/login', (req, res) => {

    const { usuario, password } = req.body;

    if (!usuario || !password) {
        return res.status(400).json({
            mensaje: "Usuario y contraseña son obligatorios"
        });
    }

    const usuarioEncontrado = usuarios.find(
        u => u.usuario === usuario && u.password === password
    );

    if (!usuarioEncontrado) {
        return res.status(401).json({
            mensaje: "Error en la autenticación"
        });
    }

    res.status(200).json({
        mensaje: "Autenticación satisfactoria",
        usuario: usuarioEncontrado.usuario,
        rol: usuarioEncontrado.rol || "Administrador"
    });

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

        numeroFactura: "FAC-" + String(facturas.length + 1).padStart(4, "0"),

        cliente,

        producto,

        cantidad,

        total,

        fecha: new Date().toLocaleString(),

        usuario: "Administrador"

    };

    facturas.push(nuevaFactura);

    res.status(201).json({

        mensaje: "Factura registrada correctamente",
        factura: nuevaFactura

    });

});


// ===============================
// USUARIOS DEL SISTEMA
// ===============================

// Consultar usuarios
app.get('/api/usuarios', (req, res) => {

    res.json(usuariosSistema);

});

// Registrar usuario
app.post('/api/usuarios', (req, res) => {

    const { nombre, usuario, password, rol } = req.body;

    if (!nombre || !usuario || !password || !rol) {

        return res.status(400).json({

            mensaje: "Todos los campos son obligatorios"

        });

    }

    const nuevoUsuario = {

        id: usuariosSistema.length + 1,
        nombre,
        usuario,
        password,
        rol

    };

    usuariosSistema.push(nuevoUsuario);

    res.status(201).json({

        mensaje: "Usuario registrado correctamente",
        usuario: nuevoUsuario

    });

});
// ===============================
// INICIAR SERVIDOR
// ===============================

app.listen(PORT, () => {

    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);

});