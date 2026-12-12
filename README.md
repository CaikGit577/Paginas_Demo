# Paginas_Demo

Catálogo público de páginas demo hechas por Caik. Cada demo muestra un estilo distinto de página web lista para adaptar a un negocio real: comunidad, tienda, restaurante, portafolio y más.

**Catálogo en vivo:** https://caikgit577.github.io/Paginas_Demo/

## Demos

| Demo | Tipo de negocio | En vivo | Código fuente |
| --- | --- | --- | --- |
| PULSO | Comunidad y equipo de esports, con arena 3D (Three.js) y botones Liquid Glass | [Abrir demo](https://caikgit577.github.io/Paginas_Demo/pulso/) | [`demos/pulso-esports-site/`](demos/pulso-esports-site/) |

## Cómo está organizado

- `docs/` — lo que publica GitHub Pages: la galería (`docs/index.html`) y cada demo compilada en su carpeta (`docs/pulso/`, etc.).
- `demos/` — el código fuente de cada demo, una carpeta por demo.

## Agregar una demo nueva

1. Copia el código fuente en `demos/<nombre>/`.
2. Compila la demo con rutas relativas (`base: './'` en Vite) para que funcione dentro de una subcarpeta.
3. Copia el resultado compilado a `docs/<nombre>/`.
4. Agrega su tarjeta en `docs/index.html` y su fila en la tabla de arriba.
5. Sube los cambios a `main`. GitHub Pages publica `docs/` automáticamente.

## ¿Quieres una página así para tu negocio?

Escríbeme por Instagram: [@caik_muse](https://www.instagram.com/caik_muse/)
