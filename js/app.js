/* =========================================================
   TODO PARA LA CASA — lógica del sitio
   Los datos del negocio se editan acá, en NEGOCIO.
   ========================================================= */

const NEGOCIO = {
  nombre: "TODO PARA LA CASA",
  // Reemplazar por el número real con código de país, sin espacios ni guiones.
  whatsapp: "5493810000000",
  telefonoVisible: "+54 9 381 000-0000",
  zona: "San Fernando del Valle de Catamarca y alrededores",
  horarios: "Lunes a sábado, de 8:00 a 19:00"
};

const SERVICIOS = [
  {
    id: "herreria",
    nombre: "Herrería",
    emoji: "⚙️",
    descripcion: "Trabajos de hierro a medida para puertas, ventanas y espacios exteriores.",
    items: ["Rejas y portones", "Barandas y escaleras", "Puertas y ventanas de hierro", "Muebles y soportes"],
    mensaje: "Hola, quiero consultar por un trabajo de herrería."
  },
  {
    id: "pintura",
    nombre: "Pintura",
    emoji: "🖌️",
    descripcion: "Pintura de ambientes y fachadas con terminaciones cuidadas y limpieza al finalizar.",
    items: ["Interiores y exteriores", "Preparación de superficies", "Empapelado y texturas", "Retoques y restauración"],
    mensaje: "Hola, quiero consultar por un trabajo de pintura."
  },
  {
    id: "albanileria",
    nombre: "Albañilería",
    emoji: "🧱",
    descripcion: "Obra chica y mediana: refacciones, reformas y arreglos estructurales.",
    items: ["Ampliaciones y refacciones", "Revoques y contrapisos", "Demoliciones", "Colocación de losas y mampostería"],
    mensaje: "Hola, quiero consultar por un trabajo de albañilería."
  },
  {
    id: "ceramicos",
    nombre: "Cerámicos",
    emoji: "🧿",
    descripcion: "Colocación y reparación de pisos y paredes cerámicos en todos los ambientes.",
    items: ["Pisos y paredes", "Baños y cocinas", "Reparación de juntas", "Nivelación de superficies"],
    mensaje: "Hola, quiero consultar por colocación o reparación de cerámicos."
  },
  {
    id: "plomeria",
    nombre: "Plomería",
    emoji: "🚿",
    descripcion: "Instalaciones, reparaciones y mantenimiento de las cañerías de tu casa.",
    items: ["Pérdidas y obstrucciones", "Cañerías y desagües", "Grifería y artefactos", "Instalación de calefones"],
    mensaje: "Hola, quiero consultar por un trabajo de plomería."
  },
  {
    id: "general",
    nombre: "Todo general para su hogar",
    emoji: "🔧",
    descripcion: "Arreglos varios y mantenimiento para dejar la casa en orden, sin llamar a varios equipos.",
    items: ["Reparaciones en general", "Armado y colocación de muebles", "Mantenimiento de viviendas", "Ayuda con obras y mudanzas"],
    mensaje: "Hola, tengo varios arreglos generales en la casa y quiero consultar."
  }
];

function linkWhatsApp(mensaje) {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

/* ---------- Datos del negocio en toda la página ---------- */

document.querySelectorAll("[data-wa]").forEach((enlace) => {
  enlace.href = linkWhatsApp(enlace.dataset.mensaje || "Hola, quiero hacer una consulta.");
  enlace.target = "_blank";
  enlace.rel = "noopener";
});

document.querySelectorAll("[data-telefono]").forEach((n) => {
  n.textContent = NEGOCIO.telefonoVisible;
});

document.querySelectorAll("[data-zona]").forEach((n) => {
  n.textContent = NEGOCIO.zona;
});

document.querySelectorAll("[data-horarios]").forEach((n) => {
  n.textContent = NEGOCIO.horarios;
});

/* ---------- Servicios ---------- */

const grillaServicios = document.getElementById("grillaServicios");

grillaServicios.innerHTML = SERVICIOS.map((servicio) => `
  <article class="servicio revelar">
    <span class="servicio__icono" aria-hidden="true">${servicio.emoji}</span>
    <h3>${servicio.nombre}</h3>
    <p class="servicio__desc">${servicio.descripcion}</p>
    <ul class="servicio__lista">
      ${servicio.items.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <a class="servicio__enlace" href="${linkWhatsApp(servicio.mensaje)}" target="_blank" rel="noopener">
      Consultar por WhatsApp →
    </a>
  </article>
`).join("");

/* ---------- Presupuesto rápido ---------- */

document.getElementById("casillasServicios").innerHTML = SERVICIOS.map((servicio) => `
  <label class="casilla">
    <input type="checkbox" name="rubro" value="${servicio.nombre}">
    <span>${servicio.emoji} ${servicio.nombre}</span>
  </label>
`).join("");

const formulario = document.getElementById("formularioPresupuesto");
const errorFormulario = document.getElementById("errorFormulario");

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const rubros = Array.from(
    formulario.querySelectorAll('input[name="rubro"]:checked')
  ).map((casilla) => casilla.value);

  const nombre = document.getElementById("nombre").value.trim();
  const detalle = document.getElementById("detalle").value.trim();

  if (rubros.length === 0) {
    errorFormulario.textContent = "Marcá al menos un rubro para poder enviar la consulta.";
    return;
  }

  if (detalle.length < 10) {
    errorFormulario.textContent = "Contanos un poco más el trabajo (al menos 10 letras).";
    return;
  }

  errorFormulario.textContent = "";

  const mensaje = [
    `Hola! Soy ${nombre || "un cliente"}, quiero consultar por:`,
    ...rubros.map((rubro) => `• ${rubro}`),
    "",
    "Detalle del trabajo:",
    detalle
  ].join("\n");

  const enlace = document.createElement("a");
  enlace.href = linkWhatsApp(mensaje);
  enlace.target = "_blank";
  enlace.rel = "noopener";
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
});

/* ---------- Menú móvil ---------- */

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {
  const abierto = menu.classList.toggle("menu--abierto");
  menuToggle.setAttribute("aria-expanded", String(abierto));
  menuToggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

menu.addEventListener("click", (evento) => {
  if (evento.target.matches("a")) {
    menu.classList.remove("menu--abierto");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Año y animación ---------- */

document.getElementById("anio").textContent = new Date().getFullYear();

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("revelar--visible");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".revelar").forEach((elemento, indice) => {
  elemento.style.transitionDelay = `${Math.min(indice * 45, 300)}ms`;
  observador.observe(elemento);
});
