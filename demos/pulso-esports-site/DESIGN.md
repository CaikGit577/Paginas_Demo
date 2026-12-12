# PULSO — sistema visual

## Dirección

Una comunidad de esports con energía competitiva y convivencia real: composición editorial de alto contraste, tipografía condensada para titulares y microdetalles inspirados en interfaces de equipo. El motivo de órbitas y escudo enlaza la arena procedural con el lenguaje visual de PULSO. El vidrio funciona como una superficie de acción, no como sustituto del contraste ni del contenido.

## Tokens

Los valores efectivos están en `src/styles.css` bajo `:root` y `:root[data-theme='light']`.

| Token | Oscuro | Claro | Uso |
| --- | --- | --- | --- |
| `--page` | `#0a0b10` | `#f1f2ec` | Fondo principal |
| `--panel` | `#11141c` | `#fafbf7` | Superficies de sección |
| `--panel-raised` | `#171b25` | `#ffffff` | Tarjetas |
| `--ink` | `#f4f5f3` | `#151820` | Texto principal |
| `--muted` | `#a5aab5` | `#545c68` | Texto secundario |
| `--acid` | `#c9ff54` | `#b4e934` | Acento de marca, acciones y foco visual |
| `--mint` | `#74f6d7` | `#007e6c` | Señal de comunidad / modos |
| `--violet` | `#a79aff` | `#6049c5` | Profundidad y ambiente |
| `--orange` | `#ff9b77` | `#c55b3b` | Acento cálido |
| `--blue` | `#7cc9ff` | `#267bb2` | Acento social |
| `--line` | blanco al 14% | tinta al 13% | Separadores y bordes |
| `--focus` | `#baff54` | `#427500` | Indicador visible de foco |

**Tipografía:** Barlow Condensed para titulares y display; DM Sans para texto e interfaz. Las familias llegan desde Google Fonts y cuentan con alternativas del sistema en caso de falta de red.

## Componentes y comportamiento

- **Liquid Glass:** los botones usan el `GlassButton` oficial. Los estilos propios aportan color y un estado DOM legible antes del render del vidrio; el shader, motor y capa se conservan en los archivos fuente licenciados. En caso de que WebGL2 no esté disponible, el botón conserva su apariencia funcional de respaldo.
- **Arena:** WebGL transparente detrás de la composición HTML; los colores de los materiales se sincronizan con el tema. La cámara y el pixel ratio responden al tamaño de la superficie. Si WebGL no está disponible, las formas CSS permanecen visibles.
- **Filtros:** chips con estado `aria-pressed`; en pantallas angostas pueden deslizarse horizontalmente y conservan nombres completos.
- **Diálogo de ingreso:** formulario nativo, controles etiquetados y radios agrupados; el resultado solo se prepara en el navegador.
- **Tema:** un control alterna los modos y conserva la elección localmente; el color del sistema del navegador sigue el modo activo.

## Responsive y movimiento

- Ancho de contenido: `min(100% - 3.5rem, 1240px)` en escritorio, con márgenes más compactos debajo de 760 px.
- Los modos cambian de cuatro columnas a dos en 1050 px y a una columna en 520 px.
- Debajo de 760 px, la navegación se convierte en un menú expandible y la composición de la arena desplaza el emblema detrás del contenido.
- Los titulares usan escala fluida. Las preferencias de reducción de movimiento eliminan animaciones y transiciones; Three.js deja su ciclo continuo y dibuja un fotograma.
- Foco visible, salto al contenido, objetivos de controles amplios y contraste entre texto y superficies son parte del sistema, no ornamentos.

## Fuentes de intención visual

La identidad usa principios de composición, color y capas como referencia, no logotipos ni activos de otras marcas: [Google Design — visual identity in the AI era](https://design.google/library/google-ai-era-visual-identity). Para layout adaptable: [web.dev — Learn Responsive Design](https://web.dev/learn/design/). La guía técnica del vidrio es [Liquid Glass / GlassButton](https://liquidglass.onemorethink.dev/docs/button.md).
