# LiteStore 🛍️

## Descripción del proyecto

LiteStore es una tienda online desarrollada como proyecto final integrador del curso Front-End JS de Talento Tech.

El proyecto consiste en una página web de e-commerce que permite visualizar un catálogo de productos obtenido desde una API REST, agregarlos a un carrito de compras y simular la finalización de una compra.

Además, cuenta con una sección de reseñas de clientes y un formulario de contacto para que los usuarios puedan realizar consultas.

## Enlaces del proyecto

- **Tienda online:** [Ver LiteStore](https://auguss-lit3.github.io/proyecto_final_TalentoTech/)
- **Repositorio de GitHub:** [Ver código fuente](https://github.com/auguss-lit3/proyecto_final_TalentoTech)

## Tecnologías utilizadas

- **HTML5:** estructura del sitio mediante etiquetas semánticas.
- **CSS3:** estilos, diseño visual y adaptación a diferentes dispositivos.
- **JavaScript:** interactividad, manipulación del DOM y funcionalidades del carrito.
- **Bootstrap 5.3.3:** recursos y clases para los componentes visuales.
- **Google Fonts:** tipografías Inter y Michroma.
- **Fetch API:** obtención de productos desde Fake Store API.
- **LocalStorage:** almacenamiento del carrito de compras en el navegador.
- **Formspree:** recepción de mensajes del formulario de contacto.

## Funcionalidades principales

### Productos
- Obtención de productos mediante una API REST.
- Renderizado dinámico de productos en tarjetas.
- Visualización de imágenes, nombres y precios.
- Botón para agregar productos al carrito.

### Carrito de compras
- Agregar productos al carrito.
- Aumentar y disminuir cantidades.
- Eliminar productos individualmente.
- Vaciar el carrito completo.
- Actualización automática del contador.
- Cálculo de subtotales y total de compra.
- Persistencia mediante LocalStorage.
- Simulación de compra con mensaje de confirmación.

### Secciones adicionales
- Página de inicio.
- Sección de reseñas de clientes.
- Formulario de contacto con validación.
- Menú de navegación principal.

## Diseño y accesibilidad

- Diseño responsive mediante Flexbox, CSS Grid y Media Queries.
- Etiquetas semánticas HTML5.
- Texto alternativo en imágenes mediante `alt`.
- Navegación accesible mediante teclado.
- Indicadores visuales de foco.
- Metaetiquetas para SEO.
- Tipografías de Google Fonts.

## Instalación y ejecución

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto.
3. Abrir `index.html` en un navegador.
4. Explorar las diferentes secciones de LiteStore.

No es necesario instalar dependencias adicionales. Se requiere conexión a internet para cargar los productos de la API, Bootstrap y Google Fonts.

## Estructura del proyecto

```text
LiteStore/
├── index.html
├── styles.css
├── script.js
├── README.md
└── img/
    ├── portada.jpg
    └── favicon.png
```

## Autor

**Augusto López**

Proyecto desarrollado en el marco del curso Front-End JS de Talento Tech.

---

© 2026 LiteStore. Todos los derechos reservados.