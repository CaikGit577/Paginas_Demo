# PULSO — comunidad y equipo de esports

Sitio inmersivo en español para presentar una comunidad de esports. Combina una interfaz responsive, botones oficiales Liquid Glass y una arena 3D procedural hecha por completo con Three.js. No carga modelos ni texturas 3D externos y no requiere servicios de backend.

## Ejecutar en local

Requisitos: Node.js **20.19+** o **22.12+** y npm.

```bash
npm install
npm run dev
```

Vite mostrará la dirección local; normalmente `http://localhost:5173`. Para validar o previsualizar una compilación de producción:

```bash
npm run build
npm run preview
```

Demo en vivo: https://caikgit577.github.io/Paginas_Demo/pulso/ (parte del catálogo Paginas_Demo). Las fuentes Barlow Condensed y DM Sans se solicitan a Google Fonts; si no hay conexión, se usan las fuentes locales de reserva.

## Qué incluye

- **Portada 3D:** emblema, anillos, chispas instanciadas y 540 partículas generadas en código. La composición responde al ancho y al tema; en pantallas pequeñas baja el pixel ratio. La capa HTML/CSS permanece como alternativa visual si WebGL no inicia.
- **Exploración del club:** filtros por Todos, FPS, MOBA, FGC y Social; navegación a las secciones de filosofía y comunidad.
- **Tema claro/oscuro:** persistente en el navegador, con cambio de color de la barra del navegador. La navegación móvil se abre y cierra con un botón etiquetado.
- **Presentación de ingreso local:** el formulario deja elegir tag, juego e interés, prepara un texto y permite copiarlo. No lo envía ni recoge información de un servidor.
- **Liquid Glass:** `GlassButton` y su implementación de soporte se conservan fieles a los originales del repositorio de origen; `LIQUID-GLASS-LICENSE.txt` conserva la licencia MIT.
- **Accesibilidad:** enlace para saltar al contenido, estructura semántica, foco visible, controles etiquetados, diálogo modal, mensajes de estado y respeto a `prefers-reduced-motion`.

## Tecnologías y dónde editar

Versiones fijadas en `package.json`: React y React DOM 19.3.1, Vite 8.4.2, Tailwind CSS 4.3.5, Three.js 0.187.0 y `@ui-sdk/core` / `@ui-sdk/react` 0.1.0-beta.25. Tailwind se usa para su preflight; el aspecto del sitio está definido en CSS propio.

- `src/App.jsx`: textos, filtros, formulario de presentación, tema y secciones.
- `src/ArenaScene.jsx`: composición, materiales y comportamiento de la escena procedural.
- `src/styles.css`: tipografía, colores, componentes, Liquid Glass fallback y responsive.
- `DESIGN.md`: tokens y decisiones visuales.
- `src/components/liquid-glass/`: componente oficial copiado y sus dependencias originales.

## Patrón Three.js de referencia (5 líneas)

- **Ejemplo oficial:** [WebGL — BufferGeometry Points](https://threejs.org/examples/webgl_buffergeometry_points.html).
- Usa una geometría de buffers con posiciones para dibujar conjuntos de puntos, sin crear un objeto individual por partícula.
- PULSO adapta ese enfoque: 540 puntos distribuidos de forma determinista como polvo orbital alrededor del emblema.
- Las chispas repetidas usan `InstancedMesh`; anillos, iluminación y escudo se generan con geometrías Three.js.
- El ejemplo se consultó como referencia conceptual; el sitio usa una implementación propia y no importa sus assets.

## Fuentes técnicas

- [Manual oficial de Three.js: creación de una escena](https://threejs.org/manual/en/creating-a-scene.html) — escena, cámara, renderizado y ajuste de tamaño.
- [API Three.js](https://threejs.org/docs/) — módulos y clases usados por `src/ArenaScene.jsx`.
- [Liquid Glass — documentación de GlassButton](https://liquidglass.onemorethink.dev/docs/button.md) y [repositorio](https://github.com/bilalgursen/liquid-glass) — API y código originales; se conserva la licencia incluida.
- [Google Design: identidad visual en la era de IA](https://design.google/library/google-ai-era-visual-identity) — referencia de capas, color y lenguaje visual, reinterpretada para PULSO.
- [web.dev: Learn Responsive Design](https://web.dev/learn/design/) — pautas para adaptar navegación, composición y lectura en móvil.
- [Guía Vite 8 para build de producción](https://v8.vite.dev/guide/build.md) — compilación y avisos de tamaño de chunks.

## Verificación realizada

- `npm install` instaló las versiones fijadas y generó `package-lock.json`; `npm run build` terminó correctamente con Vite 8.4.2.
- En Chromium 151 headless comprobé la vista de escritorio a 1440 px y móvil a 390 px: WebGL2 activo, cuatro modos visibles, sin desbordamiento horizontal en móvil, filtro, tema persistente, formulario y copiado, menú móvil, primer foco por teclado y movimiento reducido.
- Tras añadir el favicon embebido, la recarga final registró **0 respuestas HTTP fallidas y 0 errores de consola**.
- La cadencia de `requestAnimationFrame` observada fue **26.7 fps durante 2 s a 800 × 600** en ese navegador headless con WebGL de software (SwiftShader); es una medición del sandbox, no de una GPU de usuario.
- Vite advierte que el chunk JavaScript principal mide **968.03 kB minificado** (**275.24 kB gzip**) y reporta directivas `use client` no preservadas. El build completa; son avisos del empaquetador.
