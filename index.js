// CENIT — Configuración: completa tus datos reales aquí.
const contacto = {
    email: "", // Ejemplo: nombre@hotmail.com
    whatsapp: "", // Número con 57, sin + ni espacios
    instagram: "",
    tiktok: "",
    youtube: ""
};
const videos = { 1: "videos/proyecto1.mp4" }; // Cambia la ruta si es necesario.

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
function menu(abierto) {
    navMenu.classList.toggle("active", abierto);
    menuToggle.setAttribute("aria-expanded", String(abierto));
    menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
}
menuToggle.addEventListener("click", () => menu(!navMenu.classList.contains("active")));
navMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu(false)));
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
        menu(false);
        menuToggle.focus();
    }
});

const filters = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".portfolio-item");
filters.forEach(filter => filter.addEventListener("click", () => {
    filters.forEach(btn => {
        btn.classList.toggle("active", btn === filter);
        btn.setAttribute("aria-pressed", String(btn === filter));
    });
    items.forEach(item => item.classList.toggle("hide",
        filter.dataset.filter !== "all" && item.dataset.category !== filter.dataset.filter));
}));

// Ventana de proyectos: imágenes y video sin salir de la página.
const dialog = document.getElementById("projectDialog");
const media = document.getElementById("projectMedia");
const message = document.getElementById("projectMessage");
items.forEach(item => item.querySelector(".project-open")?.addEventListener("click", () => {   
     document.getElementById("projectTitle").textContent = item.querySelector("h3").textContent.trim();
    media.replaceChildren();
    message.textContent = "";
    const original = item.querySelector("img");
    const showImage = () => {
        const img = document.createElement("img");
        img.alt = original.alt;
        img.addEventListener("error", () => {
            img.remove();
            message.textContent += " Imagen no disponible. Revisa la carpeta imagenes.";
        });
        img.src = original.getAttribute("src");
        media.replaceChildren(img);
    };
    if (videos[item.dataset.project]) {
        const video = document.createElement("video");
        video.controls = true;
video.playsInline = true;
video.preload = "metadata";
video.loop = true;
video.autoplay = true;
video.muted = true;
        video.addEventListener("error", () => {
            message.textContent = "Video no disponible. Revisa la ruta en index.js.";
            showImage();
        });
        media.append(video);
        video.src = videos[item.dataset.project];
    } else showImage();
    dialog.showModal();
}));
dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => { media.replaceChildren(); message.textContent = ""; });

document.querySelectorAll("[data-contact]").forEach(link => {
    const key = link.dataset.contact;
    const value = contacto[key].trim();
    if (!value) return;
    if (key === "email") link.href = "mailto:" + value;
    else if (key === "whatsapp") link.href = "https://wa.me/" + value.replace(/\D/g, "");
    else {
        if (!/^https:\/\//i.test(value)) return;
        link.href = value;
    }
    link.removeAttribute("aria-disabled");
    if (key !== "email") { link.target = "_blank"; link.rel = "noopener noreferrer"; }
});

// Animación progresiva: nunca oculta permanentemente los proyectos filtrados.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            if (entry.target.animate) entry.target.animate(
                [{opacity: .35, transform: "translateY(18px)"}, {opacity: 1, transform: "translateY(0)"}],
                {duration: 550, easing: "ease-out"}
            );
            observer.unobserve(entry.target);
        });
    }, {threshold: .1});
    document.querySelectorAll(".service-card, .portfolio-item, .process-item, .about-grid")
        .forEach(el => observer.observe(el));
}


// =========================
// FORMULARIO DE INSCRIPCIÓN
// =========================

const ventanaInscripcion =
    document.getElementById("ventanaInscripcion");

const abrirInscripcion =
    document.getElementById("abrirInscripcion");

const cerrarInscripcion =
    document.getElementById("cerrarInscripcion");

const formularioInscripcion =
    document.getElementById("formularioInscripcion");

// ABRIR VENTANA

abrirInscripcion.addEventListener("click", () => {

    ventanaInscripcion.showModal();

});

// CERRAR VENTANA

cerrarInscripcion.addEventListener("click", () => {

    ventanaInscripcion.close();

});

// ENVIAR INFORMACIÓN A WHATSAPP

formularioInscripcion.addEventListener("submit", (e) => {

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const edad = document.getElementById("edad").value;

    const celular = document.getElementById("celular").value;

    const correo = document.getElementById("correo").value;

    const experiencia =
        document.getElementById("experiencia").value;

    const modalidad =
        document.getElementById("modalidad").value;

    // NÚMERO DE WHATSAPP DE ACTUEMOS

    const numero = "573219658536";

    // MENSAJE

    const mensaje = `Hola, quiero ser parte de Actuemos.

*SOLICITUD DE PREINSCRIPCIÓN*

*Nombre:* ${nombre}
*Edad:* ${edad}
*Celular:* ${celular}
*Correo:* ${correo || "No indicado"}
*Experiencia actoral:* ${experiencia}
*Modalidad:* ${modalidad}

Quisiera recibir información sobre el proceso de inscripción.`;

    const url =
        "https://wa.me/" + numero +
        "?text=" + encodeURIComponent(mensaje);

    window.open(url, "_blank", "noopener,noreferrer");

});


const informacionAcademica = {

    horarios: {
    titulo: "Horarios de formación",
    contenido: `
        <h3>Lunes a viernes</h3>
        <p></p>
        <p>9:00 a.m. - 1:00 p.m.</p>

        <h3>Sabados</h3>
        <p></p>
        <p>9:00 a.m. - 1:00 p.m.</p>
    `
},

    pensum: {
        titulo: "Pénsum académico",
        contenido: `
            <p>Propuesta de contenidos de formación actoral:</p>

            <ul>
                <li>Expresión corporal</li>
                <li>Técnica vocal</li>
                <li>Improvisación</li>
                <li>Interpretación actoral</li>
                <li>Construcción de personajes</li>
                <li>Actuación frente a cámara</li>
                <li>Expresión escénica</li>
            </ul>

            <p>Contenidos sujetos a confirmación.</p>
        `
    },

    metodologia: {
        titulo: "Metodología",
        contenido: `
            <p>Formación actoral presencial.</p>

            <p>Un espacio para explorar emociones,
            desarrollar habilidades interpretativas
            y fortalecer la expresión artística.</p>
        `
    },

    duracion: {
        titulo: "Duración del programa",
        contenido: `
            <p>Programa de formación semestral.</p>

            <p> 3 años.</p>
        `
    },

   

};

function abrirInfo(tipo) {

    const info = informacionAcademica[tipo];

    document.getElementById("tituloAcademico")
        .textContent = info.titulo;

    document.getElementById("contenidoAcademico")
        .innerHTML = info.contenido;

    document.getElementById("ventanaAcademica")
        .showModal();

}


/* INFORMACIÓN DE FORMACIÓN ACTORAL */

Object.assign(informacionAcademica, {

    interpretacion: {
        titulo: "Interpretación actoral",
        contenido: `
            <p>Desarrollo de habilidades interpretativas
            mediante ejercicios escénicos y exploración
            de emociones.</p>
        `
    },

    personajes: {
        titulo: "Construcción de personajes",
        contenido: `
            <p>Construcción física, emocional y
            psicológica de personajes.</p>
        `
    },

    escenica: {
        titulo: "Presencia escénica",
        contenido: `
            <p>Manejo del espacio, seguridad y
            comunicación sobre el escenario.</p>
        `
    },

    cine: {
        titulo: "Actuación para cine",
        contenido: `
            <p>Interpretación de personajes y escenas
            para producciones cinematográficas.</p>
        `
    },

    television: {
        titulo: "Actuación para televisión",
        contenido: `
            <p>Adaptación de la interpretación
            al lenguaje televisivo.</p>
        `
    },

    casting: {
        titulo: "Preparación para casting",
        contenido: `
            <p>Preparación para audiciones y
            pruebas de actuación.</p>
        `
    },

    corporal: {
        titulo: "Expresión corporal",
        contenido: `
            <p>Exploración del movimiento y del
            cuerpo como herramienta expresiva.</p>
        `
    },

    vocal: {
        titulo: "Técnica vocal",
        contenido: `
            <p>Respiración, dicción, proyección
            y manejo de la voz.</p>
        `
    },

    movimiento: {
        titulo: "Movimiento escénico",
        contenido: `
            <p>Coordinación, conciencia corporal
            y manejo del espacio.</p>
        `
    },

    creatividad: {
        titulo: "Creatividad",
        contenido: `
            <p>Exploración de ideas y creación
            espontánea de escenas.</p>
        `
    },

    espontaneidad: {
        titulo: "Espontaneidad",
        contenido: `
            <p>Desarrollo de la capacidad de reacción
            e interpretación.</p>
        `
    },

    escucha: {
        titulo: "Escucha activa",
        contenido: `
            <p>Conexión y comunicación con otros
            actores durante una escena.</p>
        `
    }

});


/* GALERÍA DE VIDEOS DE FORMACIÓN */

function galeriaVideos(carpeta, cantidad = 4) {

      
const archivos = {



    escenica: [
        "videos/actuacion teatral/presencia escenica/C0210.mp4",
        "videos/actuacion teatral/presencia escenica/C0211.mp4",
        "videos/actuacion teatral/presencia escenica/C0213.mp4",
        "videos/actuacion teatral/presencia escenica/C0216.mp4"
    ],

/* actuacion para camara */

   cine: [
    "videos/actuacion para camara/cine/presentacion 2.mp4",
    "videos/actuacion para camara/cine/sobreactuacion.mp4"
],


     television: [
        "videos/actuacion para camara/television/presentacion.mp4",
        "videos/actuacion para camara/television/cuestion.mp4",
     ],


    

   

   
};

    let galeria = '<div class="galeria-formacion">';

for (let i = 1; i <= Math.min(cantidad, archivos[carpeta]?.length || 0); i++) {
        galeria += `
            <div class="video-tarjeta">

               <video
    src="${archivos[carpeta]?.[i - 1] || ''}"
    controls
    playsinline
    preload="metadata">
</video>

                <p>Experiencia ${i}</p>

            </div>
        `;
    }

    galeria += '</div>';

    return galeria;
}


/* AGREGAR VIDEOS A CADA BOTÓN */

const carpetasFormacion = [
    "interpretacion",
    "personajes",
    "escenica",
    "cine",
    "television",
    "casting",
    "corporal",
    "vocal",
    "movimiento",
    "creatividad",
    "espontaneidad",
    "escucha"
];

carpetasFormacion.forEach(carpeta => {

    if (informacionAcademica[carpeta]) {

        informacionAcademica[carpeta].contenido +=
            galeriaVideos(carpeta, 4);

    }

});
function abrirImagen(tipo) {
    const imagenes = {
        interpretacion: "imagenes/sol.jpeg",
        personajes: "imagenes/IMG_2700.jpg"
    };

    document.getElementById("imagenModal").src = imagenes[tipo];
    document.getElementById("ventanaImagen").style.display = "flex";
}

function cerrarImagen() {
    document.getElementById("ventanaImagen").style.display = "none";
}

