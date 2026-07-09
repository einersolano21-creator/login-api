// Función para simular el inicio de sesión
// ===============================
// LOGIN
// ===============================
async function iniciarSesion(){

    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;

    if(usuario === "" || password === ""){

        alert("Debe ingresar usuario y contraseña");
        return;

    }

    try{

        const respuesta = await fetch("http://localhost:3000/api/login",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                usuario,
                password
            })

        });

        const datos = await respuesta.json();
localStorage.setItem("usuario", datos.usuario);
localStorage.setItem("rol", datos.rol);
        alert(datos.mensaje);

        if(respuesta.ok){

            // Guardar el usuario que inició sesión
            localStorage.setItem("usuario", usuario);

            // Rol temporal
            localStorage.setItem("rol", "Administrador");

            window.location.href = "dashboard.html";

        }

    }catch(error){

        alert("Error al conectar con la API");
        console.error(error);

    }

}
// Arreglo para almacenar clientes
let clientes = [];

// Función para registrar clientes
async function guardarCliente(){

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let cedula = document.getElementById("cedula").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;

    // Validar campos vacíos
    if(
        nombre === "" ||
        apellido === "" ||
        cedula === "" ||
        telefono === "" ||
        correo === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    // Crear objeto cliente
let cliente = {
    nombre,
    apellido,
    cedula,
    telefono,
    correo
};

try {

    const respuesta = await fetch("http://localhost:3000/api/clientes", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(cliente)

    });

    const datos = await respuesta.json();

    alert(datos.mensaje);

} catch (error) {

    alert("Error al conectar con la API");

    console.error(error);

    return;
}
    // Agregar cliente a la tabla
let tabla = document.querySelector("#tablaClientes tbody");

let fila = document.createElement("tr");

fila.innerHTML = `
    <td>${nombre}</td>
    <td>${apellido}</td>
    <td>${cedula}</td>
    <td>${telefono}</td>
    <td>${correo}</td>
`;

tabla.appendChild(fila);

    console.log(clientes);

    alert("Cliente registrado correctamente");

    // Limpiar formulario
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";
}
// Arreglo para almacenar productos
let inventario = [];

// Función para agregar productos
async function agregarProducto(){

    let codigo = document.getElementById("codigo").value;
    let repuesto = document.getElementById("repuesto").value;
    let cantidad = document.getElementById("cantidad").value;
    let precio = document.getElementById("precio").value;

    try {

    const respuesta = await fetch("http://localhost:3000/api/productos", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            nombre: repuesto,
            marca: "Genérica",
            referencia: codigo,
            precio,
            stock: cantidad
        })

    });

    const datos = await respuesta.json();

    alert(datos.mensaje);

} catch (error) {

    alert("Error al conectar con la API");

    console.error(error);

    return;

}

    if(
        codigo === "" ||
        repuesto === "" ||
        cantidad === "" ||
        precio === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    let producto = {
        codigo,
        repuesto,
        cantidad,
        precio
    };



    let tabla = document.querySelector("#tablaInventario tbody");

    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${codigo}</td>
        <td>${repuesto}</td>
        <td>${cantidad}</td>
        <td>$ ${precio}</td>
    `;

    tabla.appendChild(fila);

    alert("Producto agregado correctamente");

    document.getElementById("codigo").value = "";
    document.getElementById("repuesto").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";
}
// Función para generar factura
// ===============================
// FACTURAS
// ===============================
async function generarFactura(){

    let cliente = document.getElementById("cliente").value;
    let producto = document.getElementById("producto").value;
    let cantidad = document.getElementById("cantidadFactura").value;
    let precio = document.getElementById("precioUnitario").value;

    if(
        cliente === "" ||
        producto === "" ||
        cantidad === "" ||
        precio === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    let total = cantidad * precio;

    try{

        const respuesta = await fetch("http://localhost:3000/api/facturas",{

            method: "POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                cliente,
                producto,
                cantidad,
                total
            })

        });

        const datos = await respuesta.json();

        alert(datos.mensaje);

        document.getElementById("resultadoFactura").innerHTML = `
            <h3>Factura Generada</h3>

            <p><strong>Número:</strong> ${datos.factura.numeroFactura}</p>

            <p><strong>Fecha:</strong> ${datos.factura.fecha}</p>

            <p><strong>Usuario:</strong> ${datos.factura.usuario}</p>

            <hr>

            <p><strong>Cliente:</strong> ${datos.factura.cliente}</p>

            <p><strong>Producto:</strong> ${datos.factura.producto}</p>

            <p><strong>Cantidad:</strong> ${datos.factura.cantidad}</p>

            <p><strong>Total:</strong> $ ${datos.factura.total}</p>
        `;

        // Limpiar formulario
        document.getElementById("cliente").value = "";
        document.getElementById("producto").value = "";
        document.getElementById("cantidadFactura").value = "";
        document.getElementById("precioUnitario").value = "";

    }catch(error){

        alert("Error al conectar con la API");
        console.error(error);

    }

}

// Función para mostrar reporte
async function mostrarReporte(){

    try{

        const clientesAPI = await fetch("http://localhost:3000/api/clientes");
        const productosAPI = await fetch("http://localhost:3000/api/productos");
        const facturasAPI = await fetch("http://localhost:3000/api/facturas");

        const clientes = await clientesAPI.json();
        const productos = await productosAPI.json();
        const facturas = await facturasAPI.json();

        document.getElementById("reporteSistema").innerHTML = `
            <h3>Reporte General</h3>

            <p><strong>Total Clientes:</strong> ${clientes.length}</p>

            <p><strong>Total Productos:</strong> ${productos.length}</p>

            <p><strong>Total Facturas:</strong> ${facturas.length}</p>

            <p><strong>Estado:</strong> Sistema Operativo</p>
        `;

    }catch(error){

        alert("Error al consultar la API");
        console.error(error);

    }

}
// ===============================
// DASHBOARD
// ===============================
// ===============================
// DASHBOARD
// ===============================
// ===============================
// DASHBOARD
// ===============================
async function cargarDashboard(){

    try{

        const clientesAPI = await fetch("http://localhost:3000/api/clientes");
        const productosAPI = await fetch("http://localhost:3000/api/productos");
        const facturasAPI = await fetch("http://localhost:3000/api/facturas");
        const usuariosAPI = await fetch("http://localhost:3000/api/usuarios");

        const clientes = await clientesAPI.json();
        const productos = await productosAPI.json();
        const facturas = await facturasAPI.json();
        const usuarios = await usuariosAPI.json();

        // Totales
        document.getElementById("totalClientes").innerText = clientes.length;
        document.getElementById("totalProductos").innerText = productos.length;
        document.getElementById("totalFacturas").innerText = facturas.length;
        document.getElementById("totalUsuarios").innerText = usuarios.length;
const usuario = localStorage.getItem("usuario");
const rol = localStorage.getItem("rol");

if(usuario){
    document.getElementById("usuarioActivo").innerText = usuario;
}

if(rol){
    document.getElementById("rolActivo").innerText = rol;
}
        // Última factura
        if(facturas.length > 0){

            let ultima = facturas[facturas.length - 1];

            document.getElementById("ultimaFactura").innerText =
                ultima.numeroFactura;

            document.getElementById("ultimoCliente").innerText =
                ultima.cliente;

            document.getElementById("ventasDia").innerText =
                "$ " + ultima.total;

        }

    }catch(error){

        console.error(error);

    }

}
// ===============================
// USUARIOS
// ===============================
async function guardarUsuario(){

    let nombre = document.getElementById("nombreUsuario").value;
    let usuario = document.getElementById("usuarioNuevo").value;
    let password = document.getElementById("passwordNuevo").value;
    let rol = document.getElementById("rol").value;

    if(
        nombre === "" ||
        usuario === "" ||
        password === "" ||
        rol === ""
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    try{

        const respuesta = await fetch("http://localhost:3000/api/usuarios",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify({
                nombre,
                usuario,
                password,
                rol
            })

        });

        const datos = await respuesta.json();

        alert(datos.mensaje);

    }catch(error){

        alert("Error al conectar con la API");
        console.error(error);
        return;

    }

    let tabla = document.querySelector("#tablaUsuarios tbody");

    let fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${nombre}</td>
        <td>${usuario}</td>
        <td>${rol}</td>
    `;

    tabla.appendChild(fila);

    document.getElementById("nombreUsuario").value = "";
    document.getElementById("usuarioNuevo").value = "";
    document.getElementById("passwordNuevo").value = "";
    document.getElementById("rol").selectedIndex = 0;

}
// ===============================
// HISTORIAL DE FACTURAS
// ===============================
async function cargarFacturas(){

    try{

        const respuesta = await fetch("http://localhost:3000/api/facturas");

        const facturas = await respuesta.json();

        let tabla = document.querySelector("#tablaFacturas tbody");

        tabla.innerHTML = "";

        facturas.forEach(factura => {

            let fila = document.createElement("tr");

           fila.innerHTML = `
    <td>${factura.numeroFactura}</td>
    <td>${factura.fecha}</td>
    <td>${factura.usuario}</td>
    <td>${factura.cliente}</td>
    <td>${factura.producto}</td>
    <td>${factura.cantidad}</td>
    <td>$ ${factura.total}</td>
`;

            tabla.appendChild(fila);

        });

    }catch(error){

        alert("Error al consultar el historial de facturas");
        console.error(error);

    }

}
// ===============================
// BUSCAR PRODUCTO POR CÓDIGO
// ===============================
async function buscarProducto(){

    let codigo = document.getElementById("buscarCodigo").value;

    if(codigo === ""){

        alert("Digite el código del producto");
        return;

    }

    try{

        const respuesta = await fetch("http://localhost:3000/api/productos");

        const productos = await respuesta.json();

        const producto = productos.find(
            p => p.referencia === codigo
        );

        if(producto){

            alert(
                "Producto encontrado\n\n" +
                "Nombre: " + producto.nombre + "\n" +
                "Código: " + producto.referencia + "\n" +
                "Precio: $" + producto.precio + "\n" +
                "Stock: " + producto.stock
            );

        }else{

            alert("Producto no encontrado");

        }

    }catch(error){

        console.error(error);
        alert("Error al consultar la API");

    }

}
// ===============================
// BUSCAR CLIENTE POR CÉDULA
// ===============================
async function buscarCliente(){

    let cedula = document.getElementById("buscarCedula").value;

    if(cedula === ""){

        alert("Digite una cédula");

        return;

    }

    try{

        const respuesta = await fetch("http://localhost:3000/api/clientes");

        const clientes = await respuesta.json();

        const cliente = clientes.find(c => c.cedula === cedula);

        if(cliente){

            alert(
                "Cliente encontrado\n\n" +
                "Nombre: " + cliente.nombre + "\n" +
                "Cédula: " + cliente.cedula + "\n" +
                "Teléfono: " + cliente.telefono
            );

        }else{

            alert("Cliente no encontrado");

        }

    }catch(error){

        console.error(error);

        alert("Error al consultar la API");

    }

}
// ===============================
// BUSCAR FACTURA POR NÚMERO
// ===============================
async function buscarFactura(){

    let numero = document.getElementById("buscarFactura").value;

    if(numero === ""){

        alert("Digite el número de la factura");
        return;

    }

    try{

        const respuesta = await fetch("http://localhost:3000/api/facturas");

        const facturas = await respuesta.json();

        const factura = facturas.find(
            f => f.numeroFactura === numero
        );

        if(factura){

            alert(
                "Factura encontrada\n\n" +
                "Número: " + factura.numeroFactura + "\n" +
                "Cliente: " + factura.cliente + "\n" +
                "Producto: " + factura.producto + "\n" +
                "Cantidad: " + factura.cantidad + "\n" +
                "Total: $" + factura.total
            );

        }else{

            alert("Factura no encontrada");

        }

    }catch(error){

        console.error(error);
        alert("Error al consultar la API");

    }

}
// ===============================
// CERRAR SESIÓN
// ===============================

function cerrarSesion(){

    localStorage.removeItem("usuario");
    localStorage.removeItem("rol");

    window.location.href = "index.html";

}