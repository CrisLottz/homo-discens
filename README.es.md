<p align="center">
  <img src="docs/brand/homo-discens_logo_512.png" alt="El logo de Homo Discens: una letra H grabada de un libro antiguo, con un hombre de pie en ella y ramas de artes y oficios que salen de sus manos" width="140">
</p>

<h1 align="center">Homo Discens - Human Skill Tree</h1>

<p align="center">
  <b>Mira todo lo que sabes crecer de un cuerpo humano.</b><br>
  Responde unas veinte preguntas y obtén tu propio mapa sobre un grabado del Renacimiento:<br>
  lo que sabes, lo que se te oxidó y lo que tienes a tu alcance.
</p>

<p align="center">
  <a href="https://github.com/CrisLottz/homo-discens/tags"><img alt="Versión" src="https://img.shields.io/github/v/tag/CrisLottz/homo-discens?label=versi%C3%B3n&style=flat-square&color=8C1D33"></a>
  <a href="https://github.com/CrisLottz/homo-discens/actions/workflows/ci.yml"><img alt="Comprobaciones" src="https://img.shields.io/github/actions/workflow/status/CrisLottz/homo-discens/ci.yml?branch=main&label=comprobaciones&style=flat-square"></a>
  <a href="LICENSE"><img alt="Licencia: MIT" src="https://img.shields.io/github/license/CrisLottz/homo-discens?label=licencia&style=flat-square&color=8C1D33"></a>
  <img alt="Se abre en un navegador" src="https://img.shields.io/badge/se%20abre%20en-un%20navegador-8C1D33?style=flat-square">
  <img alt="Funciona sin conexión" src="https://img.shields.io/badge/funciona-sin%20conexi%C3%B3n-8C1D33?style=flat-square">
  <img alt="Obsidian 1.7.2 o posterior" src="https://img.shields.io/badge/Obsidian-1.7.2%2B-8C1D33?style=flat-square">
  <a href="https://community.obsidian.md/plugins/human-skill-tree"><img alt="Comunidad de Obsidian: publicado" src="https://img.shields.io/badge/comunidad%20de%20Obsidian-publicado-8C1D33?style=flat-square"></a>
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-2A2E35?style=for-the-badge&logo=javascript&logoColor=ECE7DC">
  <img alt="Canvas" src="https://img.shields.io/badge/Canvas-2A2E35?style=for-the-badge&logo=html5&logoColor=ECE7DC">
  <img alt="SVG" src="https://img.shields.io/badge/SVG-2A2E35?style=for-the-badge&logo=svg&logoColor=ECE7DC">
  <img alt="Sin dependencias" src="https://img.shields.io/badge/sin%20dependencias-2A2E35?style=for-the-badge">
</p>

<p align="center">
  <a href="https://crislottz.github.io/homo-discens/?lang=es"><b>Abrir el mapa</b></a> ·
  <a href="https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens.html"><b>Descargarlo</b></a> ·
  <a href="#cómo-se-usa">Cómo se usa</a> ·
  <a href="#en-obsidian">En Obsidian</a> ·
  <a href="#tus-datos">Tus datos</a> ·
  <a href="#participa">Participa</a> ·
  <a href="CHANGELOG.md">Changelog (en inglés)</a>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>Español</b>
</p>

<p align="center">
  <a href="https://crislottz.github.io/homo-discens/?lang=es"><img src="docs/media/es/demo.webp" alt="Al señalar partes del cuerpo grabado, sus habilidades crecen de él; después el mapa muestra solo lo que la persona sabe y lo que tiene a su alcance"></a>
</p>

<p align="center"><em>El mapa de Bruno, una persona inventada.</em></p>

Un árbol de habilidades como los de los juegos de rol, pero de la vida real: 158 habilidades en 14 partes del cuerpo y 304 conexiones entre ellas, cada una con su motivo. La programación sale del cerebro, los idiomas de la boca y la alfarería de la palma de la mano. Lo que hace casi todo el mundo crece junto al cuerpo, y cuanto más especializada es una habilidad, más lejos queda.

## Cómo se usa

- **En línea:** abre [crislottz.github.io/homo-discens](https://crislottz.github.io/homo-discens/?lang=es) en una computadora o un teléfono. No hay cuenta ni nada que instalar. Se abre en español o en inglés, según lo que pida tu navegador, y en *Opciones* se cambia.
- **En tu computadora:** descarga [`homo-discens.html`](https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens.html) y ábrelo con tu navegador. Es un solo archivo y funciona sin internet.
- **En Obsidian:** como plugin, con tu mapa guardado en tu vault. [Cómo se instala](#en-obsidian).

Después:

1. **Responde las preguntas.** Son entre 19 y 25, elegidas según lo que ya respondiste, y a veces adivina una habilidad. También puedes saltarlas y llenar el mapa a mano.
2. **Añade lo que falte** con tus palabras («toco ukelele, hablo ruso»). Se une al mapa, que crece cuando no hay sitio.
3. **Sube de nivel con pruebas.** Cada habilidad tiene cinco pruebas, cosas que puedes demostrar que hiciste, y tu nivel es cuántas has pasado, en cualquier orden. Lo que aprendiste y dejaste se marca como oxidado.
4. **Explora.** Señala una parte del cuerpo y sus habilidades crecen de ella; señala una habilidad para ver con qué se conecta y por qué.
5. **Fíltralo:** lo que sabes, lo que tienes a tu alcance (aún no lo sabes, pero se conecta con dos o más cosas que sí), lo que te falta, por nivel, parte del cuerpo o nombre.
6. **Guárdalo como imagen** para compartirlo.

| Papel viejo | Oscuro |
|---|---|
| ![El mapa completo de Bruno en papel viejo](docs/media/es/map-paper.jpg) | ![El mismo mapa en la versión oscura](docs/media/es/map-dark.jpg) |

Para ver un mapa lleno sin llenar el tuyo, descarga [`examples/bruno.es.json`](examples/bruno.es.json) y ábrelo con *Opciones → Abrir datos*. Eso reemplaza el mapa en pantalla, así que guarda antes el tuyo con *Guardar datos*.

### En Obsidian

El mapa también viene como plugin de [Obsidian](https://obsidian.md). Se abre en su propia pestaña, aparte de tus notas, y tus respuestas se guardan en un archivo de tu vault, así que se sincronizan y se respaldan con todo lo demás.

![El mapa de Bruno abierto en una pestaña de Obsidian, con las habilidades de una mano saliendo de ella](docs/media/es/obsidian.jpg)

1. Abre [su página en el directorio de la comunidad de Obsidian](https://community.obsidian.md/plugins/human-skill-tree) y pulsa **Add to Obsidian**, o busca *Human Skill Tree*, que es como se llama ahí, en los ajustes, dentro de *Plugins de la comunidad*.
2. Instálalo y actívalo.
3. Haz clic en la personita de la barra izquierda, o usa el comando *Abrir tu mapa*.

- **Tu mapa es `homo-discens.json`,** en la raíz del vault. En los ajustes del plugin se cambian su nombre y su carpeta. Para traer el mapa que hiciste en el navegador, usa *Guardar datos* allá y *Abrir datos* aquí.
- **No tiene acceso a tus notas ni a internet.** La página corre aislada y el plugin solo lee y escribe ese archivo; las imágenes y archivos que guardes van a tus descargas. [Una comprobación](scripts/check-plugin.mjs) detiene la publicación si el plugin pudiera conectarse a un servidor.
- **Obsidian te avisa cuando hay una versión nueva.** Para instalarlo a mano, descomprime [`homo-discens-obsidian.zip`](https://github.com/CrisLottz/homo-discens/releases/latest/download/homo-discens-obsidian.zip) en la carpeta `.obsidian/plugins/` de tu vault.
- **Es solo para computadora:** no se ha probado en un teléfono.

### Hombre o mujer

En *Opciones* también se cambia la figura y se puede oscurecer su zona íntima. La figura cambia además un poco el mapa:

- **Tres habilidades son de cada una:** masculinidad, caballerosidad y ser buen padre; feminidad, sororidad y ser buena madre. Las demás son las mismas para los dos.
- **Las pruebas de fuerza y de carrera cuestan lo mismo a ambos.** Press de banca, dominadas y fondos siguen los estándares de [Strength Level](https://strengthlevel.com/strength-standards), donde una mujer que levanta la mitad de su peso es tan fuerte para su sexo como un hombre que levanta todo el suyo. Los 10 km pasan de 60 a 70 minutos, el 16 % que separa los [tiempos medios de hombres y mujeres](https://marathonhandbook.com/how-long-does-it-take-to-run-10k/).

Lo que marcas en una figura se conserva si cambias a la otra.

## Tus datos

Lo que respondes se queda en tu navegador, o en tu vault si usas el plugin de Obsidian. No hay servidor, cuenta, estadísticas de uso ni IA, y la política de seguridad de la propia página hace que el navegador rechace cualquier conexión; [una comprobación](scripts/check-page.mjs) detiene la publicación si eso cambia.

- **Borrar los datos del navegador borra el mapa.** *Guardar datos* lo guarda en un archivo y *Abrir datos* lo recupera, también en otro dispositivo.
- El mapa en línea, el descargado y el de Obsidian no comparten datos. Pásalo de uno a otro con esos dos botones.
- Las preguntas sobre intimidad van al final y se pueden saltar, y esa parte no sale en la imagen guardada a menos que lo actives.

## Participa

- **¿Falta una habilidad, o una prueba o una conexión está mal?** [Abre un issue](https://github.com/CrisLottz/homo-discens/issues), en español o en inglés.
- **¿Quieres cambiarlo tú?** Haz un fork y manda un pull request. Necesita Node 20 o posterior y no hay nada que instalar:

```bash
node build.mjs    # dist/homo-discens.html
npm run check     # el catálogo, la entrevista jugada por personas inventadas, la página construida y el plugin
npm ci --prefix lint && npm run lint    # las reglas de Obsidian para plugins; solo este descarga paquetes
```

**Para añadir una habilidad:**

1. Escribe una línea en `src/skills.js`: su id, qué tan especializada es (de 1 a 5) y su icono.
2. Escribe su nombre, su papel, cinco pruebas que alguien pueda demostrar y sus conexiones en **cada** archivo de `src/lang/`.
3. Ponla en un tema de `src/questions.js`.
4. Ejecuta `node icons.mjs <icons.json>` (del paquete npm `@iconify-json/game-icons`), luego `node layout.mjs` para buscarle sitio, y `npm run check`, que dice lo que falta.

**Para añadir un idioma,** copia `src/lang/en.js` con su código nuevo, tradúcelo y añade su botón en `src/index.html`. La comprobación lo compara con el inglés, clave por clave.

## Cómo funciona

- **La entrevista** (`src/questions.js`) tiene 34 temas. Cada uno tiene una probabilidad de «sí» que se mueve con tus respuestas a través de las conexiones entre habilidades. Pregunta el tema que más vale, adivina una habilidad cuando ya sabes casi todas sus vecinas y se detiene cuando lo que queda es probablemente un «no». `src/quiz.js` la dibuja.
- **Tus propias habilidades** se comparan primero con el catálogo (otros nombres, errores al teclear). Lo demás va al sitio libre más cercano junto a su parte del cuerpo, que se deduce de unas pocas palabras clave. Valen los nombres en español y en inglés, sea cual sea el idioma de la página.
- **El mapa** (`src/app.js`) dibuja ramas y conexiones en un canvas y las habilidades en SVG. `src/filters.js` tiene los filtros y `src/figures.js` los grabados.
- **La hoja vieja** (`src/sheet.js`) dibuja las manchas, los dobleces, el marco de carta náutica, el círculo y el cuadrado de Vitruvio, la rosa de los vientos y la escritura en espejo. `tools/paper.py` hace el grano del papel.
- **Los idiomas** (`src/lang/`) tienen todas las frases de la página. `src/speak.js` elige uno y lo escribe en el catálogo.
- **El orden** sale de `layout.mjs`: da los sitios junto al cuerpo a las habilidades comunes y los lejanos a las especializadas, mantiene juntas las que se conectan y deja espacio para los nombres en todos los idiomas.
- `src/icons.js` y `src/layout.js` los escriben las herramientas, no se tocan a mano.
- **Un mapa incorporado:** un archivo en `profiles/` tiene su propia página en `dist/`. Git ignora las dos carpetas, así que los mapas personales nunca se publican.
- **El plugin de Obsidian** (`obsidian/`) pone la página terminada en un marco aislado y ocupa el lugar del almacenamiento del navegador, así que la página es la misma del sitio web. `build.mjs` lo escribe en `dist/obsidian/human-skill-tree/`.

## Créditos

- **Figura masculina:** Andrés Vesalio, *De Humani Corporis Fabrica Epitome*, [Wellcome Collection L0048809](https://commons.wikimedia.org/wiki/File:Vesalius,_%27De_Humani_Corporis_Fabrica_Epitome%27_Wellcome_L0048809.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Recortada y recoloreada.
- **Figura femenina:** Gérard de Lairesse para Govert Bidloo, *Ontleding des menschelyken lichaams* (1690), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bidloo_Ontleding_1690_02.jpg), dominio público. Recortada y recoloreada.
- **Iconos:** [game-icons.net](https://game-icons.net), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- **Logo:** hecho con la figura masculina y los iconos de arriba, con sus mismas licencias.
- **Tipografías:** IM Fell English, Alegreya, Alegreya Sans, Cormorant y Meddon, [SIL Open Font License](assets/fonts/OFL.txt).

## Más proyectos

<table>
  <tr>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/vaultscapes"><img src="https://raw.githubusercontent.com/CrisLottz/vaultscapes/main/docs/brand/vaultscapes_social_preview.jpg" alt="Vaultscapes"></a><br>
      <a href="https://github.com/CrisLottz/vaultscapes"><b>Vaultscapes</b></a><br>
      Tu vault de Obsidian como una galaxia, un cerebro o un cuadro sinóptico.
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/obsidian-claude-second-brain"><img src="https://raw.githubusercontent.com/CrisLottz/obsidian-claude-second-brain/main/docs/brand/obsidian-claude-second-brain_social_preview.jpg" alt="Obsidian + Claude Second Brain"></a><br>
      <a href="https://github.com/CrisLottz/obsidian-claude-second-brain"><b>Obsidian + Claude Second Brain</b></a><br>
      Un segundo cerebro listo para Obsidian, que tu IA puede leer y mantener en orden.
    </td>
    <td width="33%" valign="top">
      <a href="https://github.com/CrisLottz/tiktok-video-skill/blob/main/README.es.md"><img src="https://raw.githubusercontent.com/CrisLottz/tiktok-video-skill/main/docs/brand/tiktok-video-skill_social_preview.jpg" alt="TikTok Video Skill"></a><br>
      <a href="https://github.com/CrisLottz/tiktok-video-skill/blob/main/README.es.md"><b>TikTok Video Skill</b></a><br>
      Tu agente de IA convierte una explicación en un video vertical narrado.
    </td>
  </tr>
</table>

## Licencia

El código es [MIT](LICENSE). Los grabados, iconos y tipografías conservan las licencias de [Créditos](#créditos).
