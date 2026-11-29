# MyCustomCV

**Español** | [English](README.en.md)

Creador local de curriculums en HTML, CSS y JavaScript. Permite editar contenido,
personalizar la distribucion y probar diferentes diseños con una vista previa.

**No requiere servidor, instalacion ni conexion a Internet para su uso habitual.**

## Funcionalidades

- **63 opciones de diseño:** 19 plantillas base y 44 estilos predefinidos.
- Edicion de datos personales, foto y secciones.
- Secciones de texto libre, listas de entradas y etiquetas.
- Reordenamiento mediante flechas o arrastre.
- Colores, tipografias, tamanos, espaciado y CSS personalizado.
- Plantilla **Libre**, con zonas de cabecera, lateral, contenido principal y pie.
- Anchos de seccion y columnas de contenido configurables.
- Titulos con diferentes estilos y niveles con etiquetas, barras o puntos.
- Miniaturas ilustrativas y datos ficticios de demostracion por diseño.
- Interfaz en espanol e ingles.
- Plantilla ATS, comprobaciones orientativas y metadatos JSON-LD opcionales.
- Editor acoplable o flotante.

Las plantillas base tienen distribuciones fijas; las opciones de zona se aplican
a la plantilla Libre. Las miniaturas representan la distribucion y los colores,
pero no son capturas exactas del CV.

## Vista previa de las plantillas

Capturas reales de los **63 diseños**, usando las demos ficticias de Alex Rivera.
El GIF cambia automaticamente cada 3 segundos y muestra tres CV por diapositiva.
Es compatible con GitHub; no tiene controles de slider ni necesita JavaScript.

![Recorrido animado de los 63 diseños de CV](docs/previews/templates.gif)

<details>
<summary>Ver ejemplos estaticos en detalle</summary>

Pulsa una imagen para verla ampliada, sin animacion.

| Moderna (barra lateral) | Lateral con foto redonda | Verde oscuro, barra derecha |
| --- | --- | --- |
| [<img src="docs/previews/modern.png" width="240" alt="CV moderno con barra lateral oscura">](docs/previews/modern.png) | [<img src="docs/previews/foto.png" width="240" alt="CV con lateral violeta y foto redonda">](docs/previews/foto.png) | [<img src="docs/previews/preset-2.png" width="240" alt="CV verde oscuro con barra derecha">](docs/previews/preset-2.png) |

| Lila con titulos en banda | Linea de tiempo celeste, sin barra | ATS (una columna, texto plano) |
| --- | --- | --- |
| [<img src="docs/previews/preset-17.png" width="240" alt="CV lila con titulos en banda">](docs/previews/preset-17.png) | [<img src="docs/previews/preset-11.png" width="240" alt="CV con linea de tiempo celeste sin barra lateral">](docs/previews/preset-11.png) | [<img src="docs/previews/ats.png" width="240" alt="CV ATS de una columna y texto plano">](docs/previews/ats.png) |

</details>

Las capturas usan titulos estandar en ingles; los textos de las demos conservan
su idioma original. Son ejemplos, no datos personales ni credenciales reales.

## Inicio rapido

1. Descarga o copia la carpeta completa del proyecto.
2. Abre [index.html](index.html) en un navegador moderno con JavaScript habilitado.
3. Si es tu primera vez, completa tus datos en **Contenido** y selecciona una
   plantilla en **diseño**. Si ya tienes un JSON exportado por MyCustomCV, pulsa
   **Importar JSON** para recuperar tu CV sin escribirlo otra vez.
4. Guarda una copia con **Exportar JSON** o utiliza **Imprimir / PDF**.

Mantiene `css/`, `js/`, `designs/` y `lib/` junto al HTML. Copiar solamente
`index.html` no es suficiente para ejecutar el editor.

Node.js solo es necesario para regenerar el catalogo de diseños o ejecutar las
pruebas; no es necesario para usar la aplicacion.

## Trabajar con las plantillas y demos

Seleccionar otra plantilla cambia el diseño, **no reemplaza tus datos**.

En la pestana **diseño** hay dos acciones independientes:

| Accion | Resultado |
| --- | --- |
| **Aplicar distribucion** | Ordena las secciones reconocidas, aplica su distribucion recomendada y agrega las que faltan como secciones vacias. Conserva textos, entradas, foto y ajustes generales. |
| **Cargar demo del diseño** | Reemplaza el contenido y los ajustes por la muestra del diseño seleccionado, despues de pedir confirmacion. |

Las secciones personalizadas y duplicadas no se eliminan al aplicar una
distribucion. Las secciones vacias permanecen en el editor, pero no se muestran
en el CV hasta que tengan contenido.

Las demos utilizan a **Alex Rivera**, con perfiles ficticios de software, diseño
o gestion de proyectos. Sus empresas, estudios y certificaciones son ejemplos,
no credenciales reales.

**Exporta tu JSON antes de cargar una demo si deseas conservar tu trabajo.**

## Idiomas

El selector superior cambia la interfaz entre **Espanol / English** y recuerda
la eleccion.

Tambien cambia los titulos estandar del CV en el editor, la vista previa y el
HTML descargado: Contacto, Perfil, Experiencia, Educacion, Habilidades, Idiomas
y Certificaciones.

**No traduce automaticamente descripciones, datos personales ni titulos
personalizados.** El contenido original se conserva al alternar idiomas.

Las traducciones y su motor estan en [js/i18n.js](js/i18n.js). Se cargan mediante
un script local para seguir funcionando con `file://`, sin solicitar archivos
JSON mediante `fetch()`.

## Guardado, importacion y exportacion

- **Guardado automatico:** el contenido y el diseño se guardan en `localStorage`
  del navegador; el idioma y la posicion del editor tambien se recuerdan.
- **Exportar JSON:** descarga el contenido y los ajustes para respaldarlos o
  recuperarlos mediante **Importar JSON**.
- **JSON Resume:** descarga una representacion de los campos compatibles con
  ese formato. No sustituye al respaldo completo: no incluye todos los ajustes
  ni las secciones personalizadas. Revisa las fechas, que se exportan tal como
  estan escritas.
- **Importar PDF (LinkedIn):** permite seleccionar un PDF e intentar extraer
  sus datos. Se desarrollo inicialmente para los PDF de perfil de LinkedIn,
  pero tambien puedes probar otros PDF de CV. Reemplaza el contenido previa
  confirmacion; la compatibilidad depende del formato y los resultados requieren
  revision.
- **Descargar HTML:** exporta el CV con los estilos incorporados, sin el editor.
- **Imprimir / PDF:** abre el dialogo del navegador; selecciona guardar como PDF
  y revisa la paginacion antes de confirmar.

### Importar un CV desde PDF

Si tienes tu CV en PDF, puedes intentar recuperar sus datos para editarlos sin
escribir todo manualmente:

1. Exporta primero el JSON del CV actual si deseas conservarlo.
2. Pulsa **Importar PDF (LinkedIn)** y selecciona el archivo PDF de tu equipo.
3. Confirma el reemplazo del contenido actual.
4. Revisa los datos importados y corrige nombres, fechas, secciones o textos
   que no se hayan interpretado correctamente.
5. Personaliza el diseño y utiliza **Exportar JSON** para guardar el resultado
   editable.

Aunque el boton menciona LinkedIn, **puedes probar PDF de otras fuentes**.
El importador se optimizo para la estructura de los perfiles de LinkedIn:
otros formatos, distribuciones de columnas o encabezados pueden producir
resultados incompletos, incorrectos o un error de importacion.

El PDF debe contener texto seleccionable. **No incluye OCR** para convertir
escaneos o imagenes en texto. Tampoco reproduce el diseño original del PDF:
intenta recuperar contenido para presentarlo con las plantillas de MyCustomCV.
La lectura del archivo se realiza localmente, sin subirlo a un servidor.

### Guardar tu CV y volver a editarlo, todo offline

Puedes crear tu CV, exportarlo, guardarlo en tu equipo y retomar la edicion
cuando quieras, **sin Internet, cuentas ni servidor**:

#### Primera vez: crear tu CV y su archivo JSON

1. Abre [index.html](index.html). Si no hay un CV guardado en ese navegador,
   el editor muestra datos de ejemplo para empezar.
2. Reemplaza esos datos por los tuyos: nombre, contacto, perfil, experiencia,
   educacion y las demas secciones que necesites. Puedes agregar una foto.
3. Selecciona y personaliza tu diseño; revisa el resultado en la vista previa.
4. Pulsa **Exportar JSON**. El navegador descargara un archivo llamado `cv.json`:
   ese es tu respaldo editable.
5. Guardalo donde prefieras. Puedes renombrarlo, por ejemplo,
   `mi-cv-2026-11.json`, para identificarlo y conservar distintas versiones.

**No necesitas crear ni escribir el JSON a mano:** la aplicacion lo genera
con el contenido y los ajustes de tu CV.

#### Si ya tienes tu JSON: importarlo y continuar

1. Abre [index.html](index.html), aunque estes sin conexion.
2. Pulsa **Importar JSON** y selecciona el archivo que exportaste anteriormente
   con **Exportar JSON**.
3. El editor recupera tus datos, secciones, foto y ajustes de diseño.
   **No tienes que volver a llenar todo desde cero.**
4. Edita lo que necesites y revisa la vista previa.
5. Pulsa nuevamente **Exportar JSON** para guardar una version actualizada.
   Tambien puedes descargar el HTML o generar un PDF para compartir tu CV.

**Importar JSON reemplaza el CV que este abierto; no combina ambos archivos.**
Si deseas conservar el contenido actual, exportalo antes de importar otro.

Los cambios se guardan en el navegador, pero **no modifican automaticamente el
archivo JSON que importaste**. Para actualizar tu respaldo debes exportarlo
otra vez. El navegador puede descargar una copia con otro nombre; conserva
la version mas reciente o reemplaza la anterior manualmente.

#### Que contiene el JSON

Es un archivo de texto con los datos estructurados de tu CV:

- `data`: datos personales, foto y secciones, incluyendo sus textos y entradas.
- `design`: plantilla elegida, colores, tipografia y otros ajustes visuales.

La foto se incluye dentro del respaldo cuando esta cargada. El JSON no contiene
una copia de la aplicacion ni de sus hojas CSS; para editarlo visualmente necesitas
tambien la carpeta de MyCustomCV.

Utiliza **Exportar JSON**, no **JSON Resume**, para este ciclo de guardado y
edicion. Un JSON de otra herramienta no es necesariamente compatible con
**Importar JSON**.

Tu `cv.json` es un archivo personal: **no necesitas copiarlo dentro del proyecto
ni modificar los archivos de configuracion o las demos de las plantillas**.

El HTML descargado puede abrirse offline de forma independiente y modificarse
manualmente con un editor de texto, pero **no incluye el editor visual**.
Para retomar la edicion visual, conserva el JSON junto con la carpeta completa
del proyecto; un HTML o PDF exportado no sustituye ese respaldo editable.

El almacenamiento local **no es una copia de seguridad**. Borrar los datos del
navegador, cambiar de navegador o mover el proyecto puede afectar la recuperacion
del contenido. El comportamiento de `localStorage` con `file://` depende del
navegador. Conserva respaldos JSON, especialmente si incluyes una foto grande.

La aplicacion no incluye un servicio de almacenamiento remoto ni una API de
traduccion. Protege los archivos que exportes: contienen informacion personal y
pueden incluir la foto.

## Compatibilidad ATS

Para favorecer la lectura automatica, utiliza la plantilla **ATS**, una sola
columna, encabezados estandar y habilidades como texto simple.

Las advertencias del editor son orientativas: **no garantizan superar filtros
de reclutamiento**. JSON-LD y JSON Resume tampoco garantizan que un sistema
externo reconozca todos los campos. Revisa siempre el archivo final.

## Estructura del proyecto

```text
mycustomcv/
├── index.html
├── css/
│   └── app.css
├── js/
│   ├── app.js
│   ├── i18n.js
│   └── design-content.js
├── designs/
│   ├── catalog.json
│   ├── data.js
│   ├── README.txt
│   ├── modern/
│   │   ├── style.css
│   │   ├── thumbnail.svg
│   │   ├── config.json
│   │   └── demo.json
│   ├── ... otras plantillas base
│   └── presets/
│       └── ... carpetas de estilos predefinidos
├── lib/
│   ├── pdf.min.js
│   ├── pdf.worker.min.js
│   └── linkedin-parser.js
├── scripts/
│   └── build-design-data.cjs
└── tests/
    ├── i18n.test.cjs
    └── design-content.test.cjs
```

El funcionamiento es compartido: cada diseño aporta datos y CSS, no una copia
independiente del motor JavaScript.

## Personalizar un diseño

Cada carpeta de diseño contiene:

- `style.css`: reglas visuales de la plantilla o del preset.
- `thumbnail.svg`: miniatura ilustrativa.
- `config.json`: identificador, ajustes y secciones recomendadas con su
  distribucion.
- `demo.json`: datos ficticios de muestra en el formato de importacion del editor.

Ejemplos: [configuracion Moderna](designs/modern/config.json) y
[demo Moderna](designs/modern/demo.json).

Los recursos estan registrados en [designs/catalog.json](designs/catalog.json).
El archivo [designs/data.js](designs/data.js) se genera a partir del catalogo,
las configuraciones y las demos para permitir la apertura directa del HTML.

Despues de editar el catalogo, una configuracion o una demo, ejecuta desde la
raiz del proyecto:

```bash
node scripts/build-design-data.cjs
```

No edites `designs/data.js` manualmente: la siguiente generacion sobrescribira
los cambios. Editar solo CSS o una miniatura no requiere regenerar el catalogo.

Las nuevas plantillas base que requieran otra estructura HTML necesitan tambien
soporte en el motor y en el selector; crear una carpeta no las registra por si
solo.

## Validacion

Con una version moderna de Node.js que soporte el ejecutor `node:test`:

```bash
node scripts/build-design-data.cjs --check
node --check js/app.js
node --check js/i18n.js
node --check js/design-content.js
node --test tests/*.test.cjs
```

Las pruebas cubren traduccion de titulos, conservacion de titulos personalizados,
aplicacion de distribuciones sin perdida de contenido, recomendaciones faltantes
y correspondencia entre los JSON y el catalogo generado.

Para revisar la experiencia completa, abre el HTML directamente y comprueba las
demos, el cambio de idioma, la carga de foto y la exportacion. La paginacion
depende del contenido y debe revisarse tambien en la vista de impresion.

## Licencia

El codigo propio de MyCustomCV se publica bajo la licencia
**BSD Zero Clause (0BSD)**. Consulta [LICENSE](LICENSE).

Puedes usarlo, copiarlo, modificarlo y redistribuirlo para cualquier fin,
incluido el uso comercial, gratuitamente o cobrando. No exige atribucion,
publicar tus modificaciones ni distribuirlas bajo la misma licencia.
El software se ofrece sin garantias.

Esta licencia no sustituye las licencias de componentes de terceros.
En particular, [PDF.js](https://mozilla.github.io/pdf.js/), incluido en
[lib/pdf.min.js](lib/pdf.min.js) y
[lib/pdf.worker.min.js](lib/pdf.worker.min.js), conserva la licencia
[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) y los avisos de Mozilla
Foundation presentes en sus archivos. Respeta sus condiciones al redistribuirlo.

La licencia del proyecto tampoco cambia los derechos sobre los datos personales,
las fotos o el contenido que cada usuario incorpora a su CV.
