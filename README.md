# Roller Ourense

Maqueta en HTML, CSS y JavaScript sin dependencias ni compilación. Abre `index.html` directamente o ejecuta `python3 -m http.server 8471 --bind 127.0.0.1` desde esta carpeta.

## Páginas

| Idioma | Inicio | Escuela | Clases | Eventos |
| --- | --- | --- | --- | --- |
| Español | index.html | escuela.html | clases.html | eventos.html |
| Galego | gl.html | escola.html | clases-gl.html | eventos-gl.html |
| English | en.html | school.html | classes.html | events.html |

Las rutas son relativas. El selector de idioma conserva la sección. El contacto figura al pie de cada página.

## Eventos

Los eventos están escritos directamente en la portada y en la agenda de cada idioma. Para añadir uno, copia el botón y su diálogo en ambas páginas de cada idioma. Usa identificadores únicos y actualiza las fechas ISO con la hora de Ourense, los textos, el cartel y el enlace de inscripción.

`events.js` muestra hasta tres próximos eventos en la portada y oculta el bloque si no queda ninguno. El calendario se abre en el mes del siguiente evento o en el mes actual. Los eventos pasados siguen disponibles sin inscripción a partir del día siguiente en horario de Madrid.

## GitHub Pages

Publicar la raíz de la rama `main` desde Settings → Pages → Deploy from a branch. Incluir todos los HTML, `assets/`, `events.js`, `styles.css` y `.nojekyll`. La portada del proyecto es https://artilleiro.github.io/roller-web/.

El logotipo y la [foto de salidas](https://rollerourense.es/wp-content/uploads/2018/09/ourense-patina-2.jpg) proceden de Roller Ourense. Las imágenes de portada y escuela son ilustrativas y se han generado para la maqueta. La tipografía Barlow Condensed ExtraBold se distribuye con su licencia en `assets/OFL.txt`.
