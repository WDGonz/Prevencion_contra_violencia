# Prevención contra la violencia · Codo a Codo

Sitio web informativo de un proyecto educativo de prevención de la violencia. Ofrece información general sobre tipos de violencia, señales de alerta, niveles de prevención, datos de la organización y un formulario de contacto.

> **Estado actual:** el sitio es estático (HTML, CSS y JavaScript sin backend). Antes de publicarlo deben resolverse los puntos de la sección [Pendientes antes de publicar](#pendientes-antes-de-publicar), sobre todo el destino del formulario de contacto y los datos ficticios de la página *Conócenos*.

---

## Tabla de contenidos

1. [Características](#características)
2. [Estructura del repositorio](#estructura-del-repositorio)
3. [Páginas del sitio](#páginas-del-sitio)
4. [Tecnologías y dependencias externas](#tecnologías-y-dependencias-externas)
5. [Ejecución local](#ejecución-local)
6. [Despliegue en GitHub Pages](#despliegue-en-github-pages)
7. [Configuración del formulario de contacto](#configuración-del-formulario-de-contacto)
8. [Pendientes antes de publicar](#pendientes-antes-de-publicar)
9. [Accesibilidad y buenas prácticas](#accesibilidad-y-buenas-prácticas)
10. [Solución de problemas](#solución-de-problemas)
11. [Control de versiones](#control-de-versiones)
12. [Aviso importante](#aviso-importante)
13. [Licencia](#licencia)

---

## Características

- **Diseño responsive:** menú de navegación que se despliega en pantallas pequeñas mediante un botón con `aria-expanded`.
- **Carrusel de imágenes** en la página de inicio (Bootstrap 5.3.3), con subtítulos sobre participación y convivencia.
- **Tarjetas informativas** sobre formas de violencia, valores, misión, visión y pasos de trabajo.
- **Ventana modal de cifras:** la imagen SVG con estadísticas se carga solo cuando el usuario la solicita, y puede descargarse.
- **Preguntas frecuentes** resueltas con `<details>` y `<summary>`, sin JavaScript.
- **Formulario de contacto** con validación nativa del navegador, límite de 300 caracteres en el mensaje y ventana de confirmación (`<dialog>`).
- **Pie de página común** en todas las páginas, con enlaces de navegación y redes sociales.

## Estructura del repositorio

```
Prevencion_contra_violencia/
├── .gitattributes                 # text=auto: normalización de finales de línea (LF)
├── .git/                          # historial de Git (no se publica)
├── multimedia/                    # logo e iconos compartidos por todas las páginas
│   ├── logo-prevencion.jpeg       # logo del proyecto (48 px en cabecera y pie)
│   ├── hero-home.mp4              # vídeo del hero de Index.html
│   ├── hero-sobre.mp4             # vídeo del hero de Sobrenosotros.html
│   ├── her-info.mp4               # vídeo del hero de Infogeneral.html
│   ├── hero-cono.mp4              # vídeo del hero de Conocenos.html
│   ├── hero-contac.mp4            # vídeo del hero de Contacto.html
│   ├── hero-pagina.mp4            # sin usar (antes era el hero común de las páginas interiores)
│   ├── hero2.mp4                  # primera diapositiva del carrusel de Index.html
│   ├── icons8-facebook-nuevo.svg
│   ├── icons8-instagram.svg
│   ├── icons8-linkedin.svg        # no referenciado en las páginas actuales
│   ├── icons8-twitterx.svg        # no referenciado en las páginas actuales
│   ├── icons8-gesto-de-parada-96.png   # no referenciado en las páginas actuales
│   └── 01_Unite Campaign HeroBanner-02.png  # no referenciado en las páginas actuales
└── pages/                         # sitio web (carpeta de publicación)
    ├── Index.html                 # Inicio
    ├── Sobrenosotros.html         # Sobre nosotros
    ├── Infogeneral.html           # Información general
    ├── Conocenos.html             # Conócenos (datos ficticios)
    ├── Contacto.html              # Contacto (formulario)
    ├── styles.css                 # estilos base compartidos
    ├── site-header.css            # cabecera y menú de navegación
    ├── site-footer.css            # pie de página
    ├── Sobrenosotros.css
    ├── Infogeneral.css
    ├── Infogeneral-cifras.css     # estilos de la ventana modal de cifras
    ├── Conocenos.css
    ├── Contacto.css
    ├── Contacto-modal.css         # estilos del diálogo de confirmación
    ├── navigation.js              # botón de menú móvil
    ├── Contacto.js                # envío del formulario
    ├── violencia-cifras.svg       # panel de cifras (Infogeneral)
    ├── escuchar.jpg               # fotos del carrusel de Index.html (Pexels, ver créditos en la página)
    ├── comunidad.jpg
    ├── espacios-seguros.jpg
    ├── Violencia en el trabajo-min.jpg
    ├── images.jpeg
    └── ...
```

> **Nota sobre rutas:** las páginas usan rutas relativas. Los archivos de `pages/` enlazan a `../multimedia/` para el logo y los iconos, por lo que **la carpeta `multimedia/` debe quedar al mismo nivel que `pages/`**. Al mover archivos, conserva esa relación.

## Páginas del sitio

| Archivo | Título visible | Contenido principal |
|---|---|---|
| `Index.html` | Inicio | Hero, explicación de la violencia, formas de manifestarse, carrusel, apoyo a otras personas |
| `Sobrenosotros.html` | Sobre nosotros | Misión, visión, valores, forma de trabajo (informar, escuchar, acompañar) |
| `Infogeneral.html` | Info general | Ámbitos de violencia, señales de alerta, cifras en imagen, niveles de prevención, cómo pedir ayuda, preguntas frecuentes |
| `Conocenos.html` | Conócenos | Ficha de la organización, historia, equipo, cifras, sede. **Datos ficticios** |
| `Contacto.html` | Contacto | Formulario de contacto (nombre, apellido, correo y mensaje) |

Todas las páginas comparten la misma cabecera, el mismo menú y el mismo pie de página.

## Tecnologías y dependencias externas

- **HTML5** semántico (`header`, `main`, `section`, `article`, `aside`, `nav`, `dialog`, `details`).
- **CSS3** organizado por componente, con un archivo base (`styles.css`) y hojas específicas por página.
- **JavaScript** sin frameworks ni compilación. Tres scripts:
  - `navigation.js`: abre y cierra el menú móvil.
  - `Contacto.js`: envía el formulario por `fetch` y muestra confirmación o error.
  - Un bloque `<script>` inline en `Infogeneral.html`: carga la imagen de cifras al abrir la ventana modal.
- **Bootstrap 5.3.3** desde CDN (jsDelivr). Se usa para el carrusel de `Index.html` y para utilidades de clase.
- **Google Fonts**: familia tipográfica *Kanit* desde `fonts.googleapis.com`.

No hay gestor de paquetes (`package.json`), ni proceso de build, ni dependencias locales que instalar.

## Ejecución local

El sitio no requiere instalación. Hay tres formas de verlo:

**Opción 1: abrir directamente el archivo**
Abre `pages/Index.html` con el navegador. Funciona para casi todo, pero el envío del formulario y algunas funciones de red pueden comportarse distinto que en un servidor.

**Opción 2: servidor local con Python**
Desde la raíz del repositorio (no desde `pages/`), para que `../multimedia/` resuelva correctamente:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000/pages/Index.html`.

**Opción 3: extensión Live Server de VS Code**
Abre la carpeta raíz del repositorio y lanza Live Server sobre `pages/Index.html`.

## Despliegue en GitHub Pages

El repositorio remoto es `https://github.com/WDGonz/Prevencion_contra_violencia.git` (rama `main`).

### 1. Subir los cambios

```bash
git add .
git commit -m "Documentación y preparación para despliegue"
git push origin main
```

Confirma antes de hacer `push` que no se incluyan archivos sensibles ni borradores.

### 2. Activar GitHub Pages

1. Entra al repositorio en GitHub y abre **Settings → Pages**.
2. En **Build and deployment → Source**, elige **Deploy from a branch**.
3. En **Branch**, selecciona `main` y la carpeta `/ (root)`. Guarda.
4. Espera uno o dos minutos. GitHub mostrará la URL del sitio.

### 3. Abrir la página publicada

La página de inicio del sitio está en `pages/Index.html`. El `index.html` de la raíz redirige allí para que GitHub Pages no muestre el `README` procesado por Jekyll al abrir la URL principal:

```
https://wdgonz.github.io/Prevencion_contra_violencia/pages/Index.html
```

La URL principal del repositorio abre el sitio y conserva las rutas relativas de sus hojas de estilo:

```
https://wdgonz.github.io/Prevencion_contra_violencia/
```

### 4. Comprobar el despliegue

- Revisa que las cinco páginas carguen y que el menú funcione en móvil.
- Confirma que el logo aparece (ruta `../multimedia/`).
- Comprueba que los vídeos de los heroes se reproducen sin sonido en escritorio y móvil; si no están disponibles, deben mostrarse los pósteres.
- Abre la ventana de cifras en `Infogeneral.html` y prueba la descarga del SVG.
- Verifica que las imágenes del carrusel se vean en `Index.html`.
- Revisa la consola del navegador (F12) para detectar errores 404.

### Actualizaciones posteriores

GitHub Pages vuelve a publicar automáticamente con cada `push` a `main`. Los cambios pueden tardar unos minutos en verse; usa Ctrl+F5 para evitar la caché del navegador.

## Configuración del formulario de contacto

El formulario en `Contacto.html` **todavía no tiene un destino**: su atributo es `action="#"` y no tiene `data-endpoint`. Mientras eso no cambie, `Contacto.js` muestra el aviso *"El formulario todavía no tiene un destino configurado"* y **no simula un envío exitoso**. Es un comportamiento intencional.

Para activarlo hay que elegir un servicio que reciba los datos por `POST` y devuelva una respuesta HTTP correcta (`2xx`). Algunas opciones habituales son servicios de formularios como Formspree, Getform o Netlify Forms, o un endpoint propio. Después de elegir uno:

1. Abre `pages/Contacto.html`.
2. Cambia la etiqueta del formulario, por ejemplo:

   ```html
   <form id="contact-form" action="https://formspree.io/f/TU_ID" method="post">
   ```

   o usa el atributo `data-endpoint`, que tiene prioridad sobre `action`:

   ```html
   <form id="contact-form" data-endpoint="https://tu-servicio.example/contacto" action="#" method="post">
   ```

3. Prueba el envío desde la URL publicada, no solo en local.

**Consideraciones:**
- El script envía `FormData` con los campos `nombre`, `apellido`, `email` y `mensaje`.
- Si el servicio requiere encabezados o un token, habrá que añadirlos en `Contacto.js`. Nunca publiques claves secretas en el código del sitio; usa solo claves públicas o de envío.
- Revisa el aviso de privacidad antes de recoger datos personales. El formulario pide nombre y correo, y el texto de confirmación promete respuesta por correo.

## Pendientes antes de publicar

Estos puntos se detectaron al analizar el sitio. Conviene resolverlos antes de anunciar la URL.

| # | Prioridad | Pendiente | Dónde |
|---|---|---|---|
| 1 | Alta | El formulario no tiene destino real. Hoy no envía nada. | `Contacto.html`, `Contacto.js` |
| 2 | Alta | Los datos de *Conócenos* son **ficticios** (dirección "Calle Ejemplo 123", cifras, historia, equipo). El propio archivo indica que deben reemplazarse. | `Conocenos.html` (comentario inicial, meta description, párrafos y aviso `demo-note`) |
| 3 | Alta | No hay `index.html` en la raíz. La URL base del repositorio devolverá 404 hasta que se agregue el redirect. | Raíz del repositorio |
| 4 | Media | Las redes sociales del pie apuntan a iconos sin enlace. Los `<span>` no tienen `href`. Si hay cuentas reales, conviértelos en enlaces `<a>` con `target="_blank" rel="noopener"`. | Pie en todas las páginas |
| 5 | Media | Las cifras de *Conócenos* se presentan como "de ejemplo"; si no se reemplazan, pueden inducir a error. | `Conocenos.html` |
| 6 | Media | Hay archivos en `multimedia/` y en `pages/` que no aparecen en el HTML revisado (por ejemplo, `icons8-linkedin.svg`, `icons8-twitterx.svg`, `images.jpeg`). Confirma si se usan en CSS antes de borrarlos. | Carpetas `multimedia/` y `pages/` |
| 7 | Media | Las imágenes del carrusel tienen nombres con espacios o caracteres especiales (`Violencia en el trabajo-min.jpg`). Conviene renombrarlas con guiones bajos para evitar problemas de URL. | `pages/` |
| 8 | Baja | Hay un error de formato en `Sobrenosotros.html`: el cierre `</ul>` aparece en la misma línea que `</div>`. No afecta la visualización, pero conviene corregirlo. | `Sobrenosotros.html` |
| 9 | Baja | `Index.html` usa `<img src="PERU-PROTESTAS1.jpg">` sin carpeta, mientras que el logo usa `../multimedia/`. Funciona porque las imágenes están en `pages/`, pero conviene mantener la misma convención. | `Index.html` |
| 10 | Baja | El título de todas las páginas es "Prevención de Violencia" en `Index.html` y `Contacto.html`, y "· Prevención contra la violencia" en las demás. Unifica el formato para mejorar el SEO. | `<title>` de cada página |
| 11 | Baja | Enlaces de redes y de "Escríbenos" usan `href` relativo. Revisa que todos apunten a páginas existentes. | Varias páginas |
| 12 | Baja | No hay favicon. Agrega `<link rel="icon" href="../multimedia/logo-prevencion.jpeg">` en cada página. | `<head>` de cada página |

## Accesibilidad y buenas prácticas

El sitio ya incorpora varias prácticas de accesibilidad:

- Regiones de navegación identificadas con `aria-label` (`Navegación principal`, `Navegación del pie de página`).
- Botón de menú con `aria-expanded` y `aria-label` que cambia al abrir o cerrar.
- Carrusel con `aria-label` y textos alternativos descriptivos en cada imagen.
- Formulario con `<label>` asociado a cada campo, `required`, `autocomplete` y mensajes de ayuda vinculados con `aria-describedby`.
- Estado de envío con `role="alert"` y `aria-busy` mientras se envía.
- Ventanas modales (`<dialog>`) que devuelven el foco al elemento que las abrió.

Para mantener estas prácticas, al añadir contenido:

- Escribe textos `alt` descriptivos en imágenes informativas, y `alt=""` en las decorativas.
- Usa una sola `h1` por página y mantén la jerarquía de encabezados.
- Revisa el contraste de colores con una herramienta como WAVE o Lighthouse antes de publicar.

## Solución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| El logo o los iconos no aparecen | Se movió `multimedia/`, no se respetó la ruta relativa o el archivo empieza con `_` y Jekyll lo omite | Verifica que `multimedia/` esté al mismo nivel que `pages/` y que el archivo se llame `logo-prevencion.jpeg` |
| Las imágenes del carrusel no cargan | Nombre con mayúsculas o espacios distinto al del archivo | GitHub Pages distingue mayúsculas; compara el nombre exacto |
| Mensaje "El formulario todavía no tiene un destino configurado" | Falta configurar `action` o `data-endpoint` | Ver [Configuración del formulario](#configuración-del-formulario-de-contacto) |
| Mensaje "No pudimos enviar tu mensaje" | El servicio respondió con error o no hay conexión | Revisa la URL del endpoint y la consola de red (F12 → Network) |
| Los estilos no cambian tras un `push` | Caché del navegador | Ctrl+F5 o ventana privada; espera a que termine el despliegue en la pestaña **Actions** |
| La URL base da 404 | No hay `index.html` en la raíz | Agrega el redirect de la sección de despliegue |
| El menú no se abre en móvil | Falta `navigation.js` o no se carga | Verifica la ruta `./navigation.js` y la consola |
| El carrusel no avanza | Bootstrap no cargó desde el CDN | Revisa la conexión y la URL de jsDelivr |
| Tipografía distinta | Google Fonts bloqueado | El sitio sigue funcionando con la tipografía de respaldo |

## Control de versiones

- **Rama principal:** `main`.
- **Remoto:** `origin` → `https://github.com/WDGonz/Prevencion_contra_violencia.git`.
- **`.gitattributes`:** `* text=auto`, normaliza finales de línea a LF en el repositorio.
- **Último mensaje de commit registrado:** "Alta de pagina" (se ingresaron todas las carpetas y elementos del sitio).

Convención sugerida para mensajes de commit:

```
tipo(ámbito): descripción breve

Ejemplos:
feat(contacto): conectar formulario con servicio de envío
fix(menu): corregir cierre del menú en móvil
docs(readme): actualizar instrucciones de despliegue
content(conocenos): reemplazar datos ficticios por datos reales
```

## Aviso importante

Este sitio ofrece **información general** y no sustituye la atención de profesionales de la salud, de servicios de apoyo especializados ni de los servicios de emergencia. Ante un peligro inmediato, comunícate con los servicios de emergencia de tu país o zona. Cualquier texto del sitio que mencione servicios, teléfonos o direcciones debe verificarse antes de publicarse.

## Licencia

Pendiente de definir por el equipo del proyecto. Mientras no exista un archivo `LICENSE`, el contenido sigue siendo propiedad de sus autores, y nadie tiene permiso para reutilizarlo sin autorización. Para un proyecto educativo abierto, puedes considerar licencias como CC BY 4.0 (contenido) o MIT (código).

---

*Documento generado a partir del análisis de los archivos del repositorio. Revisa los datos de contacto y las cifras antes de publicarlos.*
