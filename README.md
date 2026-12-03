# TODO PARA LA CASA

Sitio web para un negocio de servicios del hogar: herrería, pintura, albañilería, cerámicos, plomería y todo general para su hogar.

- **Sitio publicado:** https://todo-para-la-casa.vercel.app
- **Repositorio:** https://github.com/gretelmichalczuk-ops/todo-para-la-casa

Pensado para dos públicos: **dueños de casa** que quieren arreglar o mejorar su vivienda y **contratistas** que necesitan un equipo para sus obras. La acción principal es **contactar por WhatsApp**, disponible en botones de servicios, cabecera, pie y un botón flotante.

## Contenido

- `index.html` — estructura: inicio, servicios, proceso, galería, opiniones, presupuesto rápido, contacto y preguntas frecuentes.
- `css/estilos.css` — estilos, paleta azul/naranja y diseño responsive.
- `js/app.js` — datos del negocio, lista de servicios, enlaces de WhatsApp y generación del mensaje de presupuesto.

## Cómo verlo

Abrir `index.html` con doble clic en cualquier navegador. No requiere servidor ni conexión.

## Antes de publicarlo

Editar el objeto `NEGOCIO` al principio de `js/app.js`:

- `whatsapp`: número real con código de país, sin espacios ni guiones (por ejemplo `5493811234567`). El valor actual `5493810000000` es un **ejemplo**.
- `telefonoVisible`: texto del teléfono que aparece en la página.
- `zona` y `horarios`: datos reales de atención.

También conviene reemplazar:

- Las fotos/galería ilustrativas por fotos de trabajos reales.
- Los testimonios de ejemplo en `index.html` (sección «Opiniones») por comentarios reales.

## Notas

- El formulario de «Presupuesto rápido» no guarda datos en un servidor: arma un mensaje con los rubros marcados y lo abre en WhatsApp para que el visitante lo envíe.
- Los emojis se usan como ilustraciones, así que no hay que descargar imágenes y la página funciona sin internet.
