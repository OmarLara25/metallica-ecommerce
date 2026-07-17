const btnCarrito = document.getElementById("btnCarrito");
const btnProductos = document.getElementById("btnProductos");
const carritoCompras = document.getElementById("carrito");

btnCarrito.addEventListener("click", () => {
    carritoCompras.classList.toggle("show");
});

btnProductos.addEventListener("click", () => {
    document.querySelector("#productos");

    window.scrollTo({
        top: 500,
        behavior: "smooth"
    });
});

const carrito = [];

const contadorCarrito =
    document.querySelector("#contadorCarrito");

const totalCompra =
    document.querySelector("#totalCompra");

const btnVaciarCarrito =
    document.querySelector("#btnVaciarCarrito");

const listaCarrito =
    document.querySelector("#lista-carrito");

const botonesProductos =
    document.querySelectorAll(".producto__boton");


// TODOS LOS BOTONES INICIAN DESHABILITADOS

botonesProductos.forEach((boton) => {

    boton.disabled = true;

});


botonesProductos.forEach((boton) => {

    boton.addEventListener("click", () => {

        const producto = boton.closest(".producto");


        const opcionSeleccionada =

            producto.querySelector(
                ".producto__opcion--activa"
            );


        // SI NO HAY OPCIÓN SELECCIONADA NO HACE NADA

        if (!opcionSeleccionada) {

            return;

        }


        const nombreProducto =
            producto.querySelector("h3").textContent;

        const precioProducto =
            producto.querySelector(".producto__precio").textContent;

        const imagenProducto =
            producto.querySelector(".producto__imagen").src;


        const productoSeleccionado = {

            nombre: nombreProducto,
            precio: precioProducto,
            imagen: imagenProducto,
            opcion: opcionSeleccionada.dataset.opcion,
            cantidad: 1

        };


        // VERIFICAMOS SI EL PRODUCTO YA EXISTE

        const productoExistente = carrito.find(

            (producto) =>

                producto.nombre === nombreProducto &&

                producto.opcion === opcionSeleccionada.dataset.opcion

        );


        if (productoExistente) {

            productoExistente.cantidad++;

        } else {

            carrito.push(productoSeleccionado);

        }


        mostrarCarrito();

        actualizarBadge();

        calcularTotal();


        // VOLVEMOS A DESHABILITAR EL BOTÓN

        boton.disabled = true;


        // QUITAMOS LA OPCIÓN SELECCIONADA

        opcionSeleccionada.classList.remove(

            "producto__opcion--activa"

        );

    });

});


function obtenerFechaEntrega() {

    const fecha = new Date();

    fecha.setDate(fecha.getDate() + 3);

    return fecha.toLocaleDateString("es-MX");

}

function obtenerTipoOpcion(producto) {

    const nombre = producto.nombre.toLowerCase();


    if (nombre.includes("playera")) {

        return `Talla: ${producto.opcion}`;

    }


    if (nombre.includes("hoodie")) {

        return `Talla: ${producto.opcion}`;

    }


    if (nombre.includes("tenis")) {

        return `Número: ${producto.opcion}`;

    }


    if (nombre.includes("termo")) {

        return `Capacidad: ${producto.opcion}`;

    }


    return producto.opcion;

}


function mostrarCarrito() {

    listaCarrito.innerHTML = "";

    carrito.forEach((producto, indice) => {

        const precioNumerico = Number(
            producto.precio
                .replace("$", "")
                .replace(",", "")
        );

        const precioTotal = precioNumerico * producto.cantidad;


        listaCarrito.innerHTML += `

            <tr>

                <td>
                    ${producto.nombre}
                    <br>
                  <small>

                    ${obtenerTipoOpcion(producto)}

                    <br>

                    Cantidad: x${producto.cantidad}

                </small>
                </td>

                <td>
                    ${precioTotal.toLocaleString(
            "es-MX",
            {
                style: "currency",
                currency: "MXN"
            }
        )}
                </td>

                <td>
                    <img
                        src="${producto.imagen}"
                        class="carrito__imagen"
                        alt="${producto.nombre}">
                </td>

                <td>
                    ${obtenerFechaEntrega()}
                </td>

                <td>

                    <button
                        class="carrito__boton-eliminar"
                        onclick="eliminarProducto(${indice})">

                        <img
                            src="./img/icono_eliminar.png"
                            alt="Eliminar producto"
                            class="carrito__icono">

                    </button>

                </td>

            </tr>

        `;

    });

}


function eliminarProducto(indice) {

    carrito.splice(indice, 1);

    mostrarCarrito();

    actualizarBadge();

    calcularTotal();

}


function actualizarBadge() {

    let cantidadProductos = 0;


    carrito.forEach((producto) => {

        cantidadProductos += producto.cantidad;

    });


    contadorCarrito.textContent = cantidadProductos;

}


function calcularTotal() {

    let total = 0;

    carrito.forEach((producto) => {

        const precio = Number(

            producto.precio
                .replace("$", "")
                .replace(",", "")

        );

        total += precio * producto.cantidad;

    });


    totalCompra.textContent =

        total.toLocaleString(

            "es-MX",

            {
                style: "currency",
                currency: "MXN"
            }

        );

}


btnVaciarCarrito.addEventListener("click", () => {

    carrito.length = 0;

    mostrarCarrito();

    actualizarBadge();

    calcularTotal();

});


const opcionesProducto =

    document.querySelectorAll(".producto__opcion");


opcionesProducto.forEach((opcion) => {


    opcion.addEventListener("click", () => {


        const producto =

            opcion.closest(".producto");


        const opciones =

            producto.querySelectorAll(".producto__opcion");


        const botonAgregar =

            producto.querySelector(
                ".producto__boton"
            );


        opciones.forEach((boton) => {

            boton.classList.remove(
                "producto__opcion--activa"
            );

        });


        opcion.classList.add(

            "producto__opcion--activa"

        );


        // HABILITAMOS EL BOTÓN

        botonAgregar.disabled = false;


    });


});