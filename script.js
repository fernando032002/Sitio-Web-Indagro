/* =========================
   MENÚ MÓVIL
========================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector(".nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const abierto = nav.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", String(abierto));
        menuBtn.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Abrir menú");
        });
    });
}


/* =========================
   DATOS DEL CATÁLOGO
========================= */

const servicios = {

    control: {
        titulo: "CONTROL ELÉCTRICO",
        descripcion: "CONTAMOS CON LO NECESARIO PARA EL CONTROL DE TUS EQUIPOS O PROCESOS EN LAS MEJORES MARCAS",
        productos: [
            {
                nombre: "", // Sustituir por el nombre correcto.
                imagen: "img/categorias/img/control.png",
                claseImagen: "img-control-1",
                descripcion: ""
            }
        ]
    },

    potencia: {
        titulo: "POTENCIA",
        descripcion: "SOLUCIONAMOS TUS NECESIDADES DE MOTORES ELECTRICOS AC, IEC/NEMA, Y REDUCTORES DE VELOCIDAD",
        productos: [
            {
                nombre: "",
                imagen: "img/categorias/img/potencia.png",
                
                descripcion: ""
            }
        ]
    },

    hidraulica: {
        titulo: "HIDRÁULICA",
        descripcion: "BOMBAS MOTORES Y VÁLVULAS PARA SUS SISTEMAS DE POTENCIA HIDRÁULICA",
        productos: [
            {
                nombre: "hshdhshhs",
                imagen: "img/categorias/img/hidraulica.png",
                descripcion: ""
            }
        ]
    },

    automatizacion: {
        titulo: "AUTOMATIZACIÓN",
        descripcion: "PONEMOS A TU DISPOSICIÓN PLC’s, HMI, MÓDULOS, SENSORES DE PROCESO, DETECCIÓN Y LO NECESARIO PARA LA AUTOMATIZACIÓN DE TU PROCESO O EQUIPO.",
        productos: [
            {
            imagen: "img/categorias/img/automatizacion.png"
        },
        {
            imagen: "img/categorias/img/marcas.png"
        }
        ]
    },

    servicios: {
        titulo: "SERVICIOS",
        descripcion: "Conoce algunos de los servicios que puede ofrecer IndAgro.",
        productos: [
            {
                nombre: "sssss",
                imagen: "img/productos/mantenimiento.jpg",
                descripcion: ""
            }

        ]
    }

};


/* =========================
   MOSTRAR Y OCULTAR CATÁLOGOS
========================= */

const seccionProductos = document.getElementById("productos");
const encabezadoProductos = document.querySelector(".productos-encabezado");

const serviceDetail = document.getElementById("serviceDetail");
const serviceTitle = document.getElementById("serviceTitle");
const serviceDescription = document.getElementById("serviceDescription");

const listaProductos = document.getElementById("listaProductos");
const backServices = document.getElementById("backServices");


function mostrarCategoria(clave) {

    const categoria = servicios[clave];

    if (
        !categoria ||
        !seccionProductos ||
        !serviceDetail ||
        !serviceTitle ||
        !serviceDescription ||
        !listaProductos
    ) {
        console.error("No se pudo mostrar la categoría:", clave);
        return;
    }

    serviceTitle.textContent = categoria.titulo;
    serviceDescription.textContent = categoria.descripcion;

    listaProductos.replaceChildren();

    // Muestra una sola imagen grande en Control Eléctrico.
    listaProductos.classList.toggle(
        "catalogo-control-unico",
        clave === "control" || clave == "potencia" || clave == "hidraulica"
    );
    listaProductos.classList.toggle(
        "automatizacion-carrusel-activo",
        clave === "automatizacion"
    );
    if (clave === "automatizacion") {

    const carrusel = document.createElement("div");
    carrusel.className = "automatizacion-carrusel";

    const imagen = document.createElement("img");
    imagen.src = categoria.productos[0].imagen;
    imagen.alt = "Equipos de automatización industrial";

    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className = "automatizacion-anterior";
    anterior.textContent = "❮";
    anterior.setAttribute("aria-label", "Imagen anterior");

    const siguiente = document.createElement("button");
    siguiente.type = "button";
    siguiente.className = "automatizacion-siguiente";
    siguiente.textContent = "❯";
    siguiente.setAttribute("aria-label", "Imagen siguiente");

    let indice = 0;

    function cambiarImagen(posicion) {
        indice = (posicion + categoria.productos.length) %
                 categoria.productos.length;

        imagen.src = categoria.productos[indice].imagen;
    }

    anterior.addEventListener("click", () => {
        cambiarImagen(indice - 1);
    });

    siguiente.addEventListener("click", () => {
        cambiarImagen(indice + 1);
    });

    carrusel.appendChild(imagen);
    carrusel.appendChild(anterior);
    carrusel.appendChild(siguiente);

    listaProductos.appendChild(carrusel);
}
    if (clave !== "automatizacion") {

    categoria.productos.forEach((producto) => {

        const tarjeta = document.createElement("article");
        tarjeta.className = "catalogo-producto-card";

        const contenedorImagen = document.createElement("div");
        contenedorImagen.className = "catalogo-imagen";

        const imagen = document.createElement("img");

        imagen.src = producto.imagen;
        imagen.alt = producto.nombre || categoria.titulo;
        imagen.loading = "lazy";

        if (producto.claseImagen) {
            imagen.classList.add(producto.claseImagen);
        }

        imagen.addEventListener("error", () => {

            imagen.alt = `No se pudo cargar la imagen: ${
                producto.nombre || categoria.titulo
            }`;

            imagen.classList.add("imagen-no-disponible");

        }, { once: true });

        contenedorImagen.appendChild(imagen);
        

        if (producto.nombre || producto.descripcion) {

            const contenido = document.createElement("div");
            contenido.className = "catalogo-producto-info";

            if (producto.nombre) {

                const nombre = document.createElement("h3");
                nombre.textContent = producto.nombre;

                contenido.appendChild(nombre);
            }

            if (producto.descripcion) {

                const descripcion = document.createElement("p");
                descripcion.textContent = producto.descripcion;

                contenido.appendChild(descripcion);
            }

            tarjeta.appendChild(contenido);
        }
        tarjeta.appendChild(contenedorImagen);
        listaProductos.appendChild(tarjeta);

    });
}
    seccionProductos.classList.add("ocultar-categorias");
    serviceDetail.classList.add("mostrar");

    serviceDetail.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}
/* =========================
   CARRUSEL AUTOMÁTICO AUTOMATIZACIÓN
========================= */

let intervaloAutomatizacion;

function iniciarCarruselAutomatizacion() {
    detenerCarruselAutomatizacion();

    intervaloAutomatizacion = setInterval(() => {
        document.querySelector(".automatizacion-siguiente").click();
    }, 12000); // 12000 = 12 segundos
}

function detenerCarruselAutomatizacion() {
    clearInterval(intervaloAutomatizacion);
}

iniciarCarruselAutomatizacion();

// Eventos de los botones de categorías.
document.querySelectorAll(".producto-boton[data-producto]").forEach((boton) => {

    boton.addEventListener("click", () => {
        mostrarCategoria(boton.dataset.producto);
    });

});


// Regresar al catálogo de categorías.
if (backServices && serviceDetail && seccionProductos) {

    backServices.addEventListener("click", () => {

        serviceDetail.classList.remove("mostrar");
        seccionProductos.classList.remove("ocultar-categorias");

        listaProductos?.classList.remove("catalogo-control-unico");

        (encabezadoProductos || seccionProductos).scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

}

// Clic en productos de la barra de navegación para regresar a los productos
document.querySelectorAll('a[href="#productos"]').forEach((enlace) => {

    enlace.addEventListener("click", () => {

        // Ocultar el catálogo que está abierto
        serviceDetail.classList.remove("mostrar");

        // Mostrar nuevamente todas las categorías
        seccionProductos.classList.remove("ocultar-categorias");

        // Limpieza el catálogo anterior
        listaProductos.replaceChildren();

    });

});

/* =========================
   CARRUSEL AUTOMÁTICO - NOSOTROS
========================= */

const carrusel = document.querySelector(".nosotros-carousel");

if (carrusel) {

    const track = carrusel.querySelector(".carousel-track");
    const slides = carrusel.querySelectorAll(".carousel-slide");

    const anterior = carrusel.querySelector(".carousel-btn.prev");
    const siguiente = carrusel.querySelector(".carousel-btn.next");

    const indicadores = carrusel.querySelectorAll(
        ".carousel-indicators button"
    );

    if (track && slides.length && anterior && siguiente) {

        let indice = 0;
        let intervalo;

        function mostrarImagen(posicion) {

            indice = (posicion + slides.length) % slides.length;

            track.style.transform = `translateX(-${indice * 100}%)`;

            indicadores.forEach((boton, i) => {

                boton.classList.toggle("active", i === indice);

            });

        }


        function iniciarCarrusel() {

            clearInterval(intervalo);

            intervalo = setInterval(() => {

                mostrarImagen(indice + 1);

            }, 3000);

        }


        siguiente.addEventListener("click", () => {

            mostrarImagen(indice + 1);
            iniciarCarrusel();

        });


        anterior.addEventListener("click", () => {

            mostrarImagen(indice - 1);
            iniciarCarrusel();

        });


        indicadores.forEach((boton, i) => {

            boton.addEventListener("click", () => {

                mostrarImagen(i);
                iniciarCarrusel();

            });

        });


        carrusel.addEventListener("mouseenter", () => {
            clearInterval(intervalo);
        });

        carrusel.addEventListener("mouseleave", iniciarCarrusel);


        mostrarImagen(0);
        iniciarCarrusel();

    }

}


/* =========================
   MOSTRAR Y OCULTAR CORREOS
========================= */

const btnCorreos = document.getElementById("btnCorreos");
const correos = document.getElementById("correos");

if (btnCorreos && correos) {

    btnCorreos.addEventListener("click", () => {

        const visible = correos.classList.toggle("mostrar");

        btnCorreos.textContent = visible
            ? "OCULTAR CORREOS"
            : "VER CORREOS";

        btnCorreos.setAttribute(
            "aria-expanded",
            String(visible)
        );

    });

}

/* =========================
   AVISO DE PRIVACIDAD
========================= */

document.addEventListener("DOMContentLoaded", function () {

    const enlaceAviso = document.getElementById("enlaceAvisoPrivacidad");

    if (enlaceAviso) {

        enlaceAviso.addEventListener("click", function (e) {

            e.preventDefault();

            document.body.classList.add("mostrando-aviso");

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    /* Regresar a las secciones desde la barra superior */

    const enlacesMenu = document.querySelectorAll(
        "#mainNav a, .logo a"
    );

    enlacesMenu.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            document.body.classList.remove("mostrando-aviso");

        });

    });

});
