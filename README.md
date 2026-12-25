# Regalo navideño romántico ❤️🎄

Página web estática hecha con HTML, CSS y JavaScript puro. Está preparada para publicarse en GitHub Pages.

## Archivos
- `index.html`: estructura y contenido.
- `style.css`: diseño responsive, animaciones y estilos.
- `script.js`: interacciones, contador, carta, regalos, música, nieve y efectos.
- `assets/photos/`: coloca aquí tus fotografías.
- `assets/music/`: carpeta para guardar tu MP3 (también puedes seleccionarlo desde el reproductor).

## Personalización imprescindible

### 1. Fecha de inicio de la relación
Abre `script.js` y modifica la primera configuración:

```js
const RELATIONSHIP_START = new Date("2026-07-25T00:00:00");
```

Usa el formato `AAAA-MM-DD`. El ejemplo es solo una fecha inicial: reemplázala por la fecha real.

### 2. Fotografías
Copia tus fotos a `assets/photos/` y utiliza estos nombres:
- `recuerdo-1.jpg`
- `recuerdo-2.jpg`
- `recuerdo-3.jpg`

Puedes usar JPG, PNG o WebP, pero si cambias la extensión también debes cambiarla en `index.html`. Las fotos de muestra se sustituyen automáticamente si no están disponibles; reemplázalas antes de compartir el enlace para que la página sea completamente personal.

### 3. Música
En la página, toca **Elegir canción MP3** y selecciona un archivo de tu teléfono o computadora. El audio no se reproduce automáticamente. Si quieres alojar una canción junto al sitio, colócala en `assets/music/`; el reproductor de esta versión permite seleccionarla localmente para evitar problemas de reproducción automática y de rutas.

### 4. Textos
En `script.js` puedes editar `loveLetter`, `reasons` y `giftContent`. En `index.html` puedes cambiar los títulos y frases de las secciones.

## Publicar en GitHub Pages
1. Descomprime el ZIP.
2. Crea un repositorio nuevo en GitHub.
3. Sube `index.html`, `style.css`, `script.js`, `README.md` y la carpeta `assets` (con sus subcarpetas).
4. En el repositorio, entra en **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
7. Espera a que GitHub Pages publique el sitio y abre el enlace que aparece en esa misma sección.

## Nota
Las fuentes tipográficas se cargan desde Google Fonts, por lo que necesitan conexión a internet. La página y sus interacciones principales son estáticas y funcionan en GitHub Pages sin backend. Para una apariencia totalmente personalizada, cambia las tres imágenes de ejemplo y la fecha de inicio antes de compartirla.
